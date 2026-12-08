import{R as t}from"./iframe-CYFIe4tD.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CG0sX3ml.js";import{B as p}from"./BarChart-CFErYsk8.js";import{X as l}from"./XAxis-DHg6i2A6.js";import{Y as h}from"./YAxis-Bm21HY7j.js";import{B as x}from"./Brush-B61_cMDP.js";import{B as c}from"./Bar-B0TLWdya.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./RechartsWrapper-OqCLKgkx.js";import"./axisSelectors-CpdLDc9O.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-deHUUNdh.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./CartesianAxis-7r4NeN9o.js";import"./Layer-B4y4v-ZT.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./Label-3IqGK7iD.js";import"./types-h62VxKLy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CrwY52iw.js";import"./Rectangle-BD4S1DL_.js";import"./useAnimationId-CpBPCky0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./tooltipContext-BPAJXYbt.js";import"./ErrorBarContext-BRn8ClLC.js";import"./activeStyles-DHQEIbpQ.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./getZIndexFromUnknown-DQ_E8a3b.js";import"./useEffectiveDataKey-D-Yp8UKF.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./omit-Cq3G2Hds.js";import"./isArguments-27s-kCU1.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
