import{R as t}from"./iframe-BFYJs7_m.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CmpLA5XD.js";import{B as p}from"./BarChart-BAs5Ikfp.js";import{X as l}from"./XAxis-CCnRfWgP.js";import{Y as h}from"./YAxis-BrEcTmCW.js";import{B as x}from"./Brush-6Pm47XTw.js";import{B as c}from"./Bar-g_RpKCMq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./RechartsWrapper-R6Nsloj4.js";import"./axisSelectors-CJT5Kt-p.js";import"./polarAxisSelectors-mhK5QntG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-s0n6BGcV.js";import"./index-Df-UvbfW.js";import"./index-CmkCJwKJ.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./CartesianAxis-C7gYA77s.js";import"./Layer-huD2PsLK.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./Label-BjXA11F8.js";import"./types-DFkTuOES.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BRFKiO0e.js";import"./useAnimationId-ClqpbCbW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./tooltipContext-DCwqRZ9c.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./activeStyles-Db50eKfR.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./getZIndexFromUnknown-x0JFWgUO.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./omit-Dr_zaCnt.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
