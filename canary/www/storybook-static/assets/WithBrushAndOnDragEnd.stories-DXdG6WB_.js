import{R as t}from"./iframe-n0R-qo-k.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DpQccXB6.js";import{B as p}from"./BarChart-gqtA3-Sl.js";import{X as l}from"./XAxis-Dk9-8pzu.js";import{Y as h}from"./YAxis-SMYAPNBo.js";import{B as x}from"./Brush-Cq3jsncZ.js";import{B as c}from"./Bar-CU9k-Nh0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./RechartsWrapper-BhpwyTwf.js";import"./axisSelectors-Bue7I1_Q.js";import"./polarAxisSelectors-0QLi92rR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DQYEoo1I.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./CartesianAxis-CCgIoqS3.js";import"./Layer-BVRvFnRe.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./Label-BEkyf6a2.js";import"./types-C0Qdcf98.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-B2F577YS.js";import"./Rectangle-0pC1KsTs.js";import"./useAnimationId-B4Tn4_vD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./tooltipContext-B97V-qGA.js";import"./ErrorBarContext-D3nQt_w3.js";import"./activeStyles-DRXeQ7Ns.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./getZIndexFromUnknown-DIIbcTx_.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./omit-KFgisn08.js";import"./isArguments-vyF_Ms_Q.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
