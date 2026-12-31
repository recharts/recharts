import{R as t}from"./iframe-BvLUXgKZ.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CqlmacNm.js";import{B as p}from"./BarChart-DjzNlL3z.js";import{X as l}from"./XAxis-D3SE_fx9.js";import{Y as h}from"./YAxis-wmgJVbzZ.js";import{B as x}from"./Brush-B1uiYw0R.js";import{B as c}from"./Bar-CcsDjbWe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-no6nVUZA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bafknuc0.js";import"./index-Ch75ml2R.js";import"./index-Dp5_V057.js";import"./RechartsWrapper-DNDwea1v.js";import"./axisSelectors-DpfXO36q.js";import"./viewport-DdMX9sNQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0w28Ldah.js";import"./index-DS8M_OC2.js";import"./renderedTicksSlice-Cx0aVDXr.js";import"./index-CHTibdx5.js";import"./fillDefinitions-CjX3-cc0.js";import"./CartesianChart-Dqq-xfqH.js";import"./chartDataContext-b1jcT_QD.js";import"./CategoricalChart-yaOHLe8E.js";import"./CartesianAxis-Dmdbnas0.js";import"./tags-1ets24TJ.js";import"./Layer-JIyfL-BB.js";import"./Text-D3ty6elK.js";import"./ZIndexLayer-CcgcfUah.js";import"./Label-D1jbloXc.js";import"./types-BXVpiWZ_.js";import"./getTicks-BU1Fo3lx.js";import"./zoomAnimationRegistry-BT91Wzqi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D-AKvGw4.js";import"./Rectangle-BjZB8sVC.js";import"./useAnimationId-CDKGFLbS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuddOF3Q.js";import"./tooltipContext-C5vlwRLP.js";import"./ErrorBarContext-CG0WuBoW.js";import"./activeRowSelectors-B_4a6lHO.js";import"./activeStyles-CQzlekkc.js";import"./SetGraphicalItem-bjnkb8xr.js";import"./getZIndexFromUnknown-BYg27d_3.js";import"./useEffectiveDataKey-D7IhkBQB.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
