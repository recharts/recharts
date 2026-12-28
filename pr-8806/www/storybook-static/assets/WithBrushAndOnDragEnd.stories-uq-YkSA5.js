import{R as t}from"./iframe-B2HJRddD.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BaUi1N5-.js";import{B as p}from"./BarChart-By_Xr2Ov.js";import{X as l}from"./XAxis-Cf11qEV7.js";import{Y as h}from"./YAxis-DoVP4P03.js";import{B as x}from"./Brush-Cyh6YkYK.js";import{B as c}from"./Bar-CFvV3HmC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BS3ZAdix.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7x_AV8W.js";import"./index-CseYzCRu.js";import"./index-D-m82wu1.js";import"./RechartsWrapper-CVNXst8d.js";import"./axisSelectors-CYfWtbxo.js";import"./viewport-BR2qIgvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DFYGoxIb.js";import"./index-BVy85YJh.js";import"./renderedTicksSlice-BF-iAQRM.js";import"./index-BnPLln7N.js";import"./fillDefinitions-BObgRjHo.js";import"./CartesianChart-BsiGU-Nt.js";import"./chartDataContext-BjuNNiYj.js";import"./CategoricalChart-BG80yA2q.js";import"./CartesianAxis-BTDKKWJR.js";import"./tags-1ets24TJ.js";import"./Layer-CuyqkztB.js";import"./Text-C-LL-jo3.js";import"./ZIndexLayer-CS0glqdE.js";import"./Label-CWY2AxTa.js";import"./types-BBa64_5b.js";import"./getTicks-B3Uyjiqj.js";import"./zoomAnimationRegistry-B6uDAL3A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bq4YsdUc.js";import"./Rectangle-CHOqkIUz.js";import"./useAnimationId-BXhMw-h2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CtXZC9FN.js";import"./tooltipContext-C8UNn6Kr.js";import"./ErrorBarContext-Bn7QRHyp.js";import"./activeRowSelectors-CFEEeJje.js";import"./activeStyles-CQ6_CYjI.js";import"./SetGraphicalItem-BF6VcePp.js";import"./getZIndexFromUnknown-CS-PhqHA.js";import"./useEffectiveDataKey-B7PWYqvQ.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
