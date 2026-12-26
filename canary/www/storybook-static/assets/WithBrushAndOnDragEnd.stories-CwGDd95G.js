import{R as t}from"./iframe-DsvcyyBw.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-FpOkUw68.js";import{B as p}from"./BarChart-RHZiMimA.js";import{X as l}from"./XAxis-D72ftAYx.js";import{Y as h}from"./YAxis-B70uaqvx.js";import{B as x}from"./Brush-BRsQHBiO.js";import{B as c}from"./Bar-H2v7p9oY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./RechartsWrapper-BVN4_jmV.js";import"./axisSelectors-Ce8g5UNv.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./CartesianAxis-BX30EqYD.js";import"./tags-1ets24TJ.js";import"./Layer-1Mg9jwii.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./Label-QaGkZbQG.js";import"./types-CtVTsEBO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-Buca8aZr.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./Rectangle-DucrBNHQ.js";import"./useAnimationId-OtjbZFe5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./tooltipContext-QvMFdoAG.js";import"./ErrorBarContext-BzBEfJQH.js";import"./activeStyles-BLWZL_4Y.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./getZIndexFromUnknown-Y7MJqn5h.js";import"./useEffectiveDataKey-ByakoVs4.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
