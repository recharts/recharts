import{R as t}from"./iframe-DKHvUdoo.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dqc8ejOg.js";import{B as p}from"./BarChart-xf10Ng-O.js";import{X as l}from"./XAxis-s4tpgkls.js";import{Y as h}from"./YAxis-BGfcY9b6.js";import{B as x}from"./Brush-CIOxKpYV.js";import{B as c}from"./Bar-BmkGZutz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8A4RDoi.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BN5qzxzM.js";import"./index-DjMRhHSR.js";import"./index-Ct3VeI2H.js";import"./RechartsWrapper-CtcNwQtM.js";import"./axisSelectors-n76b2JY1.js";import"./viewport-D_gjDqDo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CwuQLx6h.js";import"./index-04Yn_JrK.js";import"./renderedTicksSlice-68GQ9tSi.js";import"./index--YR6MJbv.js";import"./fillDefinitions-BEh7Z2kv.js";import"./CartesianChart-dqrmwCbb.js";import"./chartDataContext-VyTg330r.js";import"./CategoricalChart-CHYKyhXr.js";import"./CartesianAxis-UE_degwi.js";import"./tags-1ets24TJ.js";import"./Layer-9DOU7S1-.js";import"./Text-C4u3QOcr.js";import"./ZIndexLayer-BFlquoP7.js";import"./Label-VuGrtqZg.js";import"./types-DXlEpXQg.js";import"./getTicks-qUU0jrDV.js";import"./zoomAnimationRegistry-Cl01_Agu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BpJ6m5nT.js";import"./Rectangle-AXEoGgo-.js";import"./useAnimationId-BaAuwR9k.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CUIY_ln-.js";import"./tooltipContext-CVwWfOIj.js";import"./ErrorBarContext-BWbLXZL0.js";import"./activeRowSelectors-B-3zqAZR.js";import"./activeStyles-Dk15vKRI.js";import"./SetGraphicalItem-BAY-wXNw.js";import"./getZIndexFromUnknown-BnTlTyDv.js";import"./useEffectiveDataKey-Vn8zYJlC.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
