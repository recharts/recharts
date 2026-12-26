import{R as t}from"./iframe-B0vB2GFr.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-8LVCbFld.js";import{B as p}from"./BarChart-OGKeBzPO.js";import{X as l}from"./XAxis-BaF5Yvee.js";import{Y as h}from"./YAxis-D4Y-01BW.js";import{B as x}from"./Brush-DAPVmjIZ.js";import{B as c}from"./Bar-DCSIXXPy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVy6H5Mt.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C4TS4EUA.js";import"./index-BpTV6Z6e.js";import"./index-B-gE_MHi.js";import"./RechartsWrapper-D1pwYSxC.js";import"./axisSelectors-Bx73eD81.js";import"./polarAxisSelectors-xYgq6_b8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCAJ90hN.js";import"./index-C-hg7tso.js";import"./renderedTicksSlice-B1acdyka.js";import"./index-CS3JiSPA.js";import"./fillDefinitions-DFB8gCl-.js";import"./CartesianChart-C7lOCfkD.js";import"./chartDataContext-DMfgXr4D.js";import"./CategoricalChart-C8vDCul_.js";import"./CartesianAxis-D_P_kF_d.js";import"./tags-1ets24TJ.js";import"./Layer-EI-c3BN7.js";import"./Text-BJPWTulq.js";import"./ZIndexLayer-Dwo66ks6.js";import"./Label-Y7ntQSZI.js";import"./types-f5CHZZse.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-D8HdMfk2.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-ArRJ0hqR.js";import"./Rectangle-C27-dppe.js";import"./useAnimationId-CDFZrKwl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-I0cOe8uZ.js";import"./tooltipContext-Dd2ZFSq4.js";import"./ErrorBarContext-CLtQNq9r.js";import"./activeStyles-CZHp5ANF.js";import"./SetGraphicalItem-Ctw_26P0.js";import"./getZIndexFromUnknown-CEb4qcy-.js";import"./useEffectiveDataKey-CZ60B-aK.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
