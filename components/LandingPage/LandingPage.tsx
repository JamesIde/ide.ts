import { useState } from "react";
import Image from "next/image";
import { ILandingPage } from "../../@types/generated/contentful";
import { ModalImage } from "../../@types/Modal";

import CDNModal from "components/Modal/CDNModal";
import LandingPageModal from "components/Modal/LandingPageModal";

export default function LandingPage({
  landingPage,
}: {
  landingPage: ILandingPage;
}) {
  const [modal, setModal] = useState(false);
  const [currImage, setImage] = useState<ModalImage>({
    url: "",
    width: undefined,
    height: undefined,
    description: undefined,
  });

  const openModal = (
    e: any,
    url: string,
    height: number,
    width: number,
    description: string,
  ) => {
    e.stopPropagation();
    setModal((showModal) => !showModal);

    const modalImage: ModalImage = {
      url,
      width,
      height,
      description,
    };
    setImage(modalImage);
  };

  const closeModal = () => {
    setModal(false);
  };

  const { landingPageImages } = landingPage.fields;

  return (
    <div
      className="mx-auto mb-4 w-full h-auto pt-12 md:pt-20"
      onClick={closeModal}
    >
      <div className="collection-grid-container">
        <div className="collection-grid pl-2 pr-2">
          {landingPageImages
            .sort(() => Math.random() - 0.5)
            .map(function (photo, index) {
              const src = `https:${photo.fields.file.url}`;
              // Tiny, low-quality copy from Contentful's Images API, used as the blur placeholder
              const blurDataURL = `${src}?w=20&q=30`;
              const imgWidth = photo.fields.file.details.image?.width ?? 1440;
              const imgHeight = photo.fields.file.details.image?.height ?? 2560;
              const description = photo.fields.description ?? "";
              // Same orientation check as the photo collection page
              const isTall =
                (imgHeight >= 4000 && imgWidth < 6000) ||
                (imgHeight >= 3000 && imgWidth < 3000);

              return (
                <Image
                  key={photo.fields.file.fileName}
                  src={src}
                  alt={description}
                  width={imgWidth}
                  height={imgHeight}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                  priority={index === 0}
                  style={{
                    objectFit: "cover",
                    height: "100%",
                    width: "100%",
                  }}
                  className={`border-2 ${
                    isTall ? "collection-img-span2" : "collection-img"
                  } hover:border-blue-500 hover:cursor-pointer duration-500`}
                  onClick={(e) =>
                    openModal(e, src, imgHeight, imgWidth, description)
                  }
                />
              );
            })}
        </div>
        {modal && (
          <LandingPageModal
            currImage={currImage}
            id={landingPage.sys.id}
            onClose={closeModal}
          />
        )}
      </div>
    </div>
  );
}
