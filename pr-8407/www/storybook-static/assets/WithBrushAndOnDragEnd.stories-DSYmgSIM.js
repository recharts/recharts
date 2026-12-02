import{R as t}from"./iframe-r--bDPJ2.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B3ObGt2H.js";import{B as p}from"./BarChart-DUT-zHqT.js";import{X as l}from"./XAxis-BfJIFYQR.js";import{Y as h}from"./YAxis-CpB0Hw3T.js";import{B as x}from"./Brush-BNphWwRZ.js";import{B as c}from"./Bar-CwriNMUm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./axisSelectors-YQqJNKaN.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Piu_jCyK.js";import"./index-BWu0RBmb.js";import"./index-Bu5Lw8A9.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./chartDataContext-b821UKde.js";import"./CategoricalChart-DhuCZcJ7.js";import"./CartesianAxis-Whd8aKHC.js";import"./Layer-DfuWr1iD.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./Label-Ar-4jN84.js";import"./types-IWjbOrOV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-3ko2a2x7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DKK3Vp5A.js";import"./useAnimationId-DjxDXZV3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./tooltipContext-DrsAGvF7.js";import"./ErrorBarContext-C7aYmSOV.js";import"./activeStyles-sXci804n.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./getZIndexFromUnknown-Mw24855A.js";import"./useEffectiveDataKey-BuGj1WyN.js";import"./useZoomAwareAnimation-DZl4BTPF.js";import"./omit-BTQo7rCk.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
