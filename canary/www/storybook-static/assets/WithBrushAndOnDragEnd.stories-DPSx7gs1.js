import{R as t}from"./iframe-fUPHPeot.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Bi1HWF2m.js";import{B as p}from"./BarChart-CwUGakUb.js";import{X as l}from"./XAxis-CgCwmujR.js";import{Y as h}from"./YAxis-BdeXQybb.js";import{B as x}from"./Brush-BTcXjxJD.js";import{B as c}from"./Bar-CL8UAIL0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sPBhyWt9.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DO9tceGH.js";import"./index-DRitE_qt.js";import"./index-Bd9nS5bv.js";import"./RechartsWrapper-BUHp55FP.js";import"./axisSelectors-DbPpkJr0.js";import"./polarAxisSelectors-pEEiDLVH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Co9qAk6R.js";import"./index-CL5v_iE4.js";import"./index-DDBKdoaN.js";import"./renderedTicksSlice-oBBOTOqu.js";import"./index-BjlkrRZL.js";import"./fillDefinitions-BsA1pEt5.js";import"./CartesianChart-BMowLeJM.js";import"./chartDataContext-CPYW2B-s.js";import"./CategoricalChart-DogSfifR.js";import"./CartesianAxis-rA4WEJyA.js";import"./Layer-Beynr2jS.js";import"./Text-k2K_vs-Y.js";import"./ZIndexLayer-CYHksv_a.js";import"./Label-Z99l7L3p.js";import"./types-D3e4qLVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Borw-gth.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bx6P20ED.js";import"./useAnimationId-DM0bX0eL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmmNMDeA.js";import"./tooltipContext-DENLEEBY.js";import"./ErrorBarContext-D3fR4ZFu.js";import"./activeStyles-C9ZDH7nt.js";import"./SetGraphicalItem-0nCAtPoo.js";import"./getZIndexFromUnknown-CUkMsT2k.js";import"./useEffectiveDataKey-ir7EVmEx.js";import"./useZoomAwareAnimation-sAqCjt1x.js";import"./omit-CeTrQTBW.js";import"./isArguments-yB-y1yaH.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
