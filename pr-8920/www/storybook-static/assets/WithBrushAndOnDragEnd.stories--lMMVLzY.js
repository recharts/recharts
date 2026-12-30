import{R as t}from"./iframe-DY8fbp2p.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CHr80L-O.js";import{B as p}from"./BarChart-CYUhIJXb.js";import{X as l}from"./XAxis-D2_r9PW1.js";import{Y as h}from"./YAxis-BDw0UiMt.js";import{B as x}from"./Brush-O0gV3roX.js";import{B as c}from"./Bar-BdPtDRFr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B4imLoeP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-jQWXNEll.js";import"./index-DrchQ3Ny.js";import"./index-BRw1wiJR.js";import"./RechartsWrapper-Lok6rbgj.js";import"./axisSelectors-CccJIVkF.js";import"./viewport-CD191nBs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0PfQ5ya.js";import"./index-B4lwobCe.js";import"./renderedTicksSlice-DJsKl0vq.js";import"./index-BFSlP9mQ.js";import"./fillDefinitions-B9ovOBWo.js";import"./CartesianChart-DVXcnvQw.js";import"./chartDataContext-Cs8YbyjY.js";import"./CategoricalChart-g0Lqq3jv.js";import"./CartesianAxis-DyyeKNrF.js";import"./tags-1ets24TJ.js";import"./Layer-CAatq6FV.js";import"./Text-D8iXiSaA.js";import"./ZIndexLayer-BJL6Zq96.js";import"./Label-Bvf4uzog.js";import"./types-DVDMjIIY.js";import"./getTicks-CDKheLE7.js";import"./zoomAnimationRegistry-4vcW5GDL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CP6MVNAk.js";import"./Rectangle-D5QkrNzV.js";import"./useAnimationId-BoOnU-aw.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BuHVAYpD.js";import"./tooltipContext-VN1NmqXn.js";import"./ErrorBarContext-DgOOTSXt.js";import"./activeRowSelectors-B9EKfr0R.js";import"./activeStyles-D0Trzsa_.js";import"./SetGraphicalItem-CtG_j8Lq.js";import"./getZIndexFromUnknown-yxG7unGy.js";import"./useEffectiveDataKey-BRNQHpBa.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
