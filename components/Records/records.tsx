import SafeAreaView from "components/Misc/safeAreaView";
import { IThumbnail } from "../../@types/generated/contentful";
import RecordThumbnail from "./recordThumbnail";
import LineSeparator from "components/Misc/lineSeparator";
import Link from "next/link";
import CDNImage from "components/Image/CDNImage";

export default function Records({
  records,
  displayHeroRecord,
}: {
  records: IThumbnail[];
  displayHeroRecord: boolean;
}) {
  if (displayHeroRecord) {
    records = records.filter(
      (r) => r.fields.slug === process.env.NEXT_PUBLIC_DISPLAY_RECORD_SLUG,
    );
  }

  records.sort((a, b) => {
    const dateA = new Date(a.fields.posted);
    const dateB = new Date(b.fields.posted);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <SafeAreaView>
      <div className="mx-auto w-full px-4 sm:px-6 md:w-[70%] md:px-0 xl:w-[40%] h-auto mt-10 md:mt-20">
        {/* <div className="pl-2">
          <LineSeparator
            name={displayHeroRecord ? "Latest Records" : "All Records"}
          />
        </div> */}
        {records.map((record) => {
          // return <RecordThumbnail record={record} key={record.sys.id} />;
          return <SmallCard record={record} key={record.sys.id} />;
        })}
        {/* <div className="grid grid-cols-1 gap-3">
          {records.map((record) => {
            // return <RecordThumbnail record={record} key={record.sys.id} />;
            return <SmallCard record={record} key={record.sys.id} />;
          })}
        </div> */}
        <div className="flex justify-end mt-5 md:mr-5">
          {/* {displayHeroRecord && (
            <Link href="/records">
              <button className="rounded-xl flex h-9 items-center justify-center bg-gradient-to-b from-gray-900 from-50% to-gray-800 to-50% px-3 text-gray-50 shadow hover:from-gray-800 hover:to-gray-700 active:from-gray-700 active:to-gray-600">
                View All
              </button>
            </Link>
          )} */}
        </div>
      </div>
    </SafeAreaView>
  );
}

export function SmallCard({ record }: { record: IThumbnail }) {
  return (
    <div className="hover:border-b-2 border-orange-500 hover:cursor-pointer pb-2">
      <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4 mb-2 mt-1.5">
        <h3 className="text-md font-medium text-muted-foreground hover:text-foreground transition-colors break-words">
          {record.fields.title}
        </h3>
        <p className="text-sm sm:text-md shrink-0">{record.fields.location}</p>
      </div>
      <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
        <p className="text-sm italic break-words">{record.fields.summary}</p>
        <p className="text-sm italic shrink-0">{record.fields.date} </p>
      </div>
    </div>
  );
}
