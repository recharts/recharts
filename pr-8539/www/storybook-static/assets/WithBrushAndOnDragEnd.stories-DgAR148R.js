import{R as t}from"./iframe-CHQYOZhB.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DYwvyUJ9.js";import{B as p}from"./BarChart-C_Sn-h3R.js";import{X as l}from"./XAxis-BEL3RkR5.js";import{Y as h}from"./YAxis-fJ1IrP1r.js";import{B as x}from"./Brush-Dj2h5D0o.js";import{B as c}from"./Bar-CPEq9EZD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSAmY9P5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ1BRsQ8.js";import"./index-C5RyAP1m.js";import"./index-_AC1cgI0.js";import"./RechartsWrapper-DDSrr1to.js";import"./axisSelectors-DiUNeKBY.js";import"./polarAxisSelectors-CZWMlBbD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-a_EfKxQc.js";import"./index-D5V4FQqy.js";import"./renderedTicksSlice-DwqehTJc.js";import"./index-BP0MHMpF.js";import"./fillDefinitions-w-nhoJ-g.js";import"./CartesianChart-DrFfOh32.js";import"./chartDataContext-CNw7zgIn.js";import"./CategoricalChart-C0XhcWcE.js";import"./CartesianAxis-D_jCvz0S.js";import"./tags-1ets24TJ.js";import"./Layer-BLrcE7t7.js";import"./Text-C5VEx6IU.js";import"./ZIndexLayer-D7Mr74e8.js";import"./Label-CcbpBu04.js";import"./types-DUHJoVvR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B5XmDzV4.js";import"./Rectangle-DwYPFE1p.js";import"./useAnimationId-DGkpPcY6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DcroZtMY.js";import"./tooltipContext-CaRHCNAQ.js";import"./ErrorBarContext-9sxaDoXt.js";import"./activeStyles-B2oUy4HP.js";import"./SetGraphicalItem-C6YiEFyx.js";import"./getZIndexFromUnknown-BNueCptF.js";import"./useEffectiveDataKey-Cl-pRJ7R.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
