import{R as t}from"./iframe-BPOODgmz.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BlYt9eHn.js";import{B as p}from"./BarChart-CMUuy4Di.js";import{X as l}from"./XAxis-DEjPRR1-.js";import{Y as h}from"./YAxis-CrP2vB6S.js";import{B as x}from"./Brush-BiHxEx-9.js";import{B as c}from"./Bar-B0KJP7-g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgtMOLgs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-PtC5G1W2.js";import"./index-CvfDOQqi.js";import"./index-BG7qf0rN.js";import"./RechartsWrapper-CRNjvPSG.js";import"./axisSelectors-HZ_H9aZJ.js";import"./polarAxisSelectors-BHoyvu3A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-JXsaBE65.js";import"./index-Bohx0_Gj.js";import"./renderedTicksSlice-9NmmlWYl.js";import"./index-CCpYP29O.js";import"./fillDefinitions-BkkzVkIJ.js";import"./CartesianChart-NijyUw9T.js";import"./chartDataContext-DCEmbElA.js";import"./CategoricalChart-Bp-QrdOv.js";import"./CartesianAxis-CT_tH4qL.js";import"./tags-1ets24TJ.js";import"./Layer-B_DbbFgu.js";import"./Text-BDg7HTaG.js";import"./ZIndexLayer-3ASnIYHI.js";import"./Label-RKE626_T.js";import"./types-D97O8a1d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Se6dqWQx.js";import"./Rectangle-CCtlPLyq.js";import"./useAnimationId-BsQT93zi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DcGWRvK0.js";import"./tooltipContext-B7KU8JIH.js";import"./ErrorBarContext-183pUUqT.js";import"./activeStyles-BInjQJAw.js";import"./SetGraphicalItem-SAXtzAhm.js";import"./getZIndexFromUnknown-C0L76jB1.js";import"./useEffectiveDataKey-C2U8LwSW.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
