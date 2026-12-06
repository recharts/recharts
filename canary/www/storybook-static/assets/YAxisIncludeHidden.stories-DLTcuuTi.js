import{r as f,R as e}from"./iframe-5CoN8A34.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-aead4dyC.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-rAdcHiXy.js";import{C as k}from"./ComposedChart-DfUHb-zz.js";import{X as K}from"./XAxis-BudfKtPl.js";import{L as v}from"./Legend-Bgw3h8Kr.js";import{B as a}from"./Bar-B-Ztj9DH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C0y73tnd.js";import"./get-cmkoey9f.js";import"./Label-C-ePgcmA.js";import"./Text-BkC2FEgC.js";import"./ZIndexLayer-CVBH85w6.js";import"./index-DukwBf-s.js";import"./index-DzN_XNZe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cb5PEeel.js";import"./redux-toolkit.esm-BtUOW4NH.js";import"./axisSelectors-BxI3sw4y.js";import"./diverging-B1hs_Le1.js";import"./CartesianAxis-P5gm4UvD.js";import"./Layer--Lr1n-hx.js";import"./types-ZCxtx5ku.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CJ2qgymk.js";import"./index-D-7DRTLf.js";import"./index-CgRZEucr.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BAQvzEdd.js";import"./index-BkoLQ9_P.js";import"./fillDefinitions-B2xdz4bg.js";import"./CartesianChart-DSmaJO_l.js";import"./chartDataContext-BcnBDOtI.js";import"./CategoricalChart-DLUXYpbz.js";import"./Symbols-CMCRqiKn.js";import"./symbol-DGJQwelU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-qzAC2jbB.js";import"./uniqBy-CImn2pm_.js";import"./iteratee-DGkUoK1t.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BTNpqF_l.js";import"./Rectangle-DHGamDx7.js";import"./useAnimationId-yxg56R3S.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DxUii0Qr.js";import"./tooltipContext-CzVy7jyh.js";import"./ErrorBarContext-CViPpTu7.js";import"./activeStyles-DSZjOCM9.js";import"./SetGraphicalItem-BNrYI6Vu.js";import"./getZIndexFromUnknown-CamA_HsD.js";import"./useEffectiveDataKey-Dj_Fpi46.js";import"./useZoomAwareAnimation-D7Jg0NsN.js";import"./omit-CmUZZaGs.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
