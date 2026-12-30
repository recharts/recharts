import{R as t}from"./iframe-auXR4YzP.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CHAetBia.js";import{B as p}from"./BarChart-CBDyKNp-.js";import{X as l}from"./XAxis-C0HqGmYN.js";import{Y as h}from"./YAxis-2ZRuqLrn.js";import{B as x}from"./Brush-BGkT34E9.js";import{B as c}from"./Bar-CVYs9ZE-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6COrQjaM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-v3gkT-v4.js";import"./index-VPSClfb1.js";import"./index-CFmQqpNa.js";import"./RechartsWrapper-D39kkzLW.js";import"./axisSelectors-CcYUX65p.js";import"./viewport-M-h5nENo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-W6F4OKnk.js";import"./index-CeEPVDC9.js";import"./renderedTicksSlice-BmRLP5w0.js";import"./index-CK0Ht6o1.js";import"./fillDefinitions-DAMZGpSb.js";import"./CartesianChart-CdF_ywGg.js";import"./chartDataContext-DylaOL_l.js";import"./CategoricalChart-C2-e91Ap.js";import"./CartesianAxis-CWwETadd.js";import"./tags-1ets24TJ.js";import"./Layer-D7bWOPhD.js";import"./Text-D8RkAfdg.js";import"./ZIndexLayer-OUQx5bkT.js";import"./Label-NAkkogpG.js";import"./types-QICOF_m5.js";import"./getTicks-92KtG4Hg.js";import"./zoomAnimationRegistry-I5vOce1y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-qHQFC4qn.js";import"./Rectangle-D19od265.js";import"./useAnimationId-BNGtkx4Y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ZRfVLTjB.js";import"./tooltipContext-D_1UIEZK.js";import"./ErrorBarContext-DRl_SsMP.js";import"./activeRowSelectors-BVB7Zsa4.js";import"./activeStyles-DXHG9YjK.js";import"./SetGraphicalItem-DTBpBcEU.js";import"./getZIndexFromUnknown-CqOIfW05.js";import"./useEffectiveDataKey-BRLSm5u_.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
