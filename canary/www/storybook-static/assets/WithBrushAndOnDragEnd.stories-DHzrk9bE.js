import{R as t}from"./iframe-raGBzh-L.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C0oaDPL-.js";import{B as p}from"./BarChart-CZh3SAzm.js";import{X as l}from"./XAxis-BZFED1oo.js";import{Y as h}from"./YAxis-DfkVrK7k.js";import{B as x}from"./Brush-B15rbYi2.js";import{B as c}from"./Bar-DTmiITXQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./RechartsWrapper-BfN99Ne3.js";import"./axisSelectors-DgwfZSvj.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-S8zE0voS.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./CartesianAxis-0gY6JpUI.js";import"./Layer-B6WQLcpY.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./Label-DVeepFzi.js";import"./types-H3-f9occ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-pRq4IkFK.js";import"./Rectangle-CpwWo2Br.js";import"./useAnimationId-CTAeaSkg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./tooltipContext-ChkVneNk.js";import"./ErrorBarContext-BskVPR9k.js";import"./activeStyles-BQ2lf2EC.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./getZIndexFromUnknown-CfFNHHeh.js";import"./useEffectiveDataKey-CXEZsUzz.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./omit-B7C-UY9q.js";import"./isArguments-Mejp5OHE.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
