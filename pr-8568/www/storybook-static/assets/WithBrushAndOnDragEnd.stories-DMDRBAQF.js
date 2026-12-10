import{R as t}from"./iframe-Cd3IroW9.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-OZxzAI_J.js";import{B as p}from"./BarChart-CheXs1MU.js";import{X as l}from"./XAxis-DHbE7yYL.js";import{Y as h}from"./YAxis-DtR5Nbwm.js";import{B as x}from"./Brush-B9Y-cPxT.js";import{B as c}from"./Bar-C_3p2V_q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./RechartsWrapper-DaX_7MM9.js";import"./axisSelectors-u_sVkHV_.js";import"./polarAxisSelectors-g-1zm_33.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dt8EMGkE.js";import"./index-DZxnSg28.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./CartesianAxis--kyVUkLs.js";import"./tags-1ets24TJ.js";import"./Layer-DamsfFTk.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./Label-Cug3oAzD.js";import"./types-C8Y1cOWE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CRFM24Zt.js";import"./Rectangle-CbLgTkvs.js";import"./useAnimationId-7Vq5ZJlr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C1FUChjw.js";import"./tooltipContext-S5m-wTXP.js";import"./ErrorBarContext-BLltJtYD.js";import"./activeStyles-BFEJh4cd.js";import"./SetGraphicalItem-fm-Wa8PA.js";import"./getZIndexFromUnknown-kDfGbgkg.js";import"./useEffectiveDataKey-CQFZ5wVa.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
