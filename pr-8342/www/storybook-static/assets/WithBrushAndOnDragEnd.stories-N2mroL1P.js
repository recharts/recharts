import{R as t}from"./iframe-DhOEC_qw.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CzLE3Qe9.js";import{B as p}from"./BarChart-B8ZdQZ4d.js";import{X as l}from"./XAxis-e45pm8q8.js";import{Y as h}from"./YAxis-CEXuafCj.js";import{B as x}from"./Brush-By-tRAdD.js";import{B as c}from"./Bar-CiGsC8dP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./axisSelectors-qpFC53ZA.js";import"./polarAxisSelectors-58FKv77D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CHenngTY.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./CartesianAxis-CoA1MVqP.js";import"./Layer-Djz-EMaP.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./Label-DEWlbn3W.js";import"./types-C0kFfdZ0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-DIQT1m5g.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Clo7Fwz_.js";import"./useAnimationId-By9WiNax.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./tooltipContext-DW61o0BL.js";import"./ErrorBarContext-DDsKaIJs.js";import"./activeStyles-Knw5fXj9.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./getZIndexFromUnknown-BlV_osF6.js";import"./useEffectiveDataKey-DK5-xzcN.js";import"./omit-DTK0f-73.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
