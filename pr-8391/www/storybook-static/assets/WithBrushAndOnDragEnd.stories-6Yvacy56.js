import{R as t}from"./iframe-DLdkDnCo.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dkxmzuly.js";import{B as p}from"./BarChart-De_YtIXW.js";import{X as l}from"./XAxis-DiMSl5Xr.js";import{Y as h}from"./YAxis-0ZMEJ-x-.js";import{B as x}from"./Brush-BwDlt4DO.js";import{B as c}from"./Bar-DRCzkTV2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-waWfWq.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CqYd7dE-.js";import"./index-C5h5c_0Q.js";import"./index-BAya1W3M.js";import"./RechartsWrapper-svEf-cqP.js";import"./axisSelectors--PkBx_9V.js";import"./polarAxisSelectors-JOYQy9ew.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DE8IlF0-.js";import"./index-BFMZA2NY.js";import"./index-AMMkQQTt.js";import"./renderedTicksSlice-CkKaQujs.js";import"./index-HO_UXn7o.js";import"./fillDefinitions-HZHSpTxS.js";import"./CartesianChart-igCvUYhL.js";import"./chartDataContext-GiBhSgwG.js";import"./CategoricalChart-D-XAn0iW.js";import"./CartesianAxis-O8_cpzUv.js";import"./Layer-BNobHra9.js";import"./Text-Ch06TSio.js";import"./ZIndexLayer-HC7k9Zo4.js";import"./Label-BJDHvkpg.js";import"./types-Ck9_oUHR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BamHPgQi.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-IV2Ban.js";import"./useAnimationId-BX-KYjYl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKQhu6ya.js";import"./tooltipContext-DLtFnjpQ.js";import"./ErrorBarContext-CjTWPL8a.js";import"./activeStyles-DBnmA3U5.js";import"./SetGraphicalItem-CxQOfdKS.js";import"./getZIndexFromUnknown-9aStWjx_.js";import"./useEffectiveDataKey-DSw7KNlT.js";import"./useZoomAwareAnimation--mmaRD6B.js";import"./omit-CMR4tmES.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
