import{R as t}from"./iframe-OjOHNDdg.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dfxo36Wg.js";import{B as p}from"./BarChart-vUJmDFCv.js";import{X as l}from"./XAxis-_zLaSDpU.js";import{Y as h}from"./YAxis-Dn6H9rXa.js";import{B as x}from"./Brush-BPTs_o9a.js";import{B as c}from"./Bar-C6RQjJw9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-84XZ6GW1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DDZTPaYE.js";import"./index-C5p6eujf.js";import"./index-CoIEx2NH.js";import"./RechartsWrapper-CLalLxnl.js";import"./axisSelectors-DKTJkEvF.js";import"./polarAxisSelectors-DmTRxYoY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BYvDOzHo.js";import"./index-D5NzgEnj.js";import"./index-DfvG2a3C.js";import"./renderedTicksSlice-CtaBfb6T.js";import"./index-Btalq1Y7.js";import"./fillDefinitions-BBQoItyl.js";import"./CartesianChart-CeCaCIDm.js";import"./chartDataContext-sBe6e4AX.js";import"./CategoricalChart-dao3ZN3z.js";import"./CartesianAxis-BHIXckrz.js";import"./Layer-B41CiNVH.js";import"./Text-CnglbL_E.js";import"./ZIndexLayer-CMxm8wfW.js";import"./Label-C_FM9OHe.js";import"./types-Bw6lI5Fv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Dlqv29lt.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-7boImCFx.js";import"./useAnimationId-DoxnEJQD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dih5sKGT.js";import"./tooltipContext-J2ZQ8pM0.js";import"./ErrorBarContext-ZIiXolko.js";import"./activeStyles-D2KQofY9.js";import"./SetGraphicalItem-5otbSzz5.js";import"./getZIndexFromUnknown-CsgPSYjZ.js";import"./useEffectiveDataKey-U0ycUmLc.js";import"./useZoomAwareAnimation-DX7wPLiR.js";import"./omit-TLDDo-Fa.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
