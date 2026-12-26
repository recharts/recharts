import{R as t}from"./iframe-Cg34QP0E.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-o_ydolPm.js";import{B as p}from"./BarChart-C1-hvBUt.js";import{X as l}from"./XAxis-Ccgo6FIq.js";import{Y as h}from"./YAxis-ctAmHZJg.js";import{B as x}from"./Brush-D1MbrnR7.js";import{B as c}from"./Bar-DfeUNRmL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./RechartsWrapper-CdiiE0Qv.js";import"./axisSelectors-iVwHn1Tt.js";import"./viewport-4b1-bpRd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./CartesianChart-DGB9Bl_U.js";import"./chartDataContext-T4DOmSS7.js";import"./CategoricalChart-B9nYDAcY.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./Layer-n8unDU9o.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./Label-DO2iwCkN.js";import"./types-B4d3IwpX.js";import"./getTicks-Bb1yiLGX.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CVwau0Ry.js";import"./Rectangle-C4iuPTZb.js";import"./useAnimationId-8qle7Olb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./tooltipContext-CVBAX5XC.js";import"./ErrorBarContext-CKO9845O.js";import"./activeRowSelectors-yOv6JNj5.js";import"./activeStyles-U039olu_.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./getZIndexFromUnknown-xJItaV9N.js";import"./useEffectiveDataKey-DIoVoKNQ.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
