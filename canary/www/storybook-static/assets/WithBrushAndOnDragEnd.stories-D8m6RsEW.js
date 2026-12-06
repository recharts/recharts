import{R as t}from"./iframe-5CoN8A34.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-rAdcHiXy.js";import{B as p}from"./BarChart-D7U3gYna.js";import{X as l}from"./XAxis-BudfKtPl.js";import{Y as h}from"./YAxis-aead4dyC.js";import{B as x}from"./Brush-Dvp7zjD3.js";import{B as c}from"./Bar-B-Ztj9DH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C0y73tnd.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BtUOW4NH.js";import"./index-DukwBf-s.js";import"./index-DzN_XNZe.js";import"./RechartsWrapper-BAQvzEdd.js";import"./axisSelectors-BxI3sw4y.js";import"./polarAxisSelectors-Cb5PEeel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B1hs_Le1.js";import"./index-D-7DRTLf.js";import"./index-CgRZEucr.js";import"./renderedTicksSlice-CJ2qgymk.js";import"./index-BkoLQ9_P.js";import"./fillDefinitions-B2xdz4bg.js";import"./CartesianChart-DSmaJO_l.js";import"./chartDataContext-BcnBDOtI.js";import"./CategoricalChart-DLUXYpbz.js";import"./CartesianAxis-P5gm4UvD.js";import"./Layer--Lr1n-hx.js";import"./Text-BkC2FEgC.js";import"./ZIndexLayer-CVBH85w6.js";import"./Label-C-ePgcmA.js";import"./types-ZCxtx5ku.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BTNpqF_l.js";import"./Rectangle-DHGamDx7.js";import"./useAnimationId-yxg56R3S.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DxUii0Qr.js";import"./tooltipContext-CzVy7jyh.js";import"./ErrorBarContext-CViPpTu7.js";import"./activeStyles-DSZjOCM9.js";import"./SetGraphicalItem-BNrYI6Vu.js";import"./getZIndexFromUnknown-CamA_HsD.js";import"./useEffectiveDataKey-Dj_Fpi46.js";import"./useZoomAwareAnimation-D7Jg0NsN.js";import"./omit-CmUZZaGs.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
