import{r as f,R as e}from"./iframe-9dimDRbs.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DlR-IBRz.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CA52WGCM.js";import{C as k}from"./ComposedChart-CdArQhYe.js";import{X as K}from"./XAxis-DChM2wxA.js";import{L as v}from"./Legend-Cez2Qhih.js";import{B as a}from"./Bar-CIJAAX8a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZQcNEp_.js";import"./get-cmkoey9f.js";import"./Label-S0vx2FEe.js";import"./Text-BApyLlaL.js";import"./ZIndexLayer-3W01pfce.js";import"./index-DqxT69DU.js";import"./index-BWZU5y1p.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CUOHaukS.js";import"./redux-toolkit.esm-WucTIvFS.js";import"./axisSelectors-Dv_RMi7D.js";import"./diverging-DDnCjfm7.js";import"./CartesianAxis-Dex3VUHs.js";import"./Layer-CGb1Oe4R.js";import"./types-Bs-PbNKN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DynDjm_6.js";import"./index-JH9eFS48.js";import"./index-B8BKS_R7.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-PIHj1eKH.js";import"./index-VIR2RY1v.js";import"./fillDefinitions-22Eepq5d.js";import"./CartesianChart-BaVZPph9.js";import"./chartDataContext-D37zcvdO.js";import"./CategoricalChart-9WF0woqc.js";import"./Symbols-DyHYLF0v.js";import"./symbol-Ct_kXecO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-zvfKWOzB.js";import"./uniqBy-B91X2Ph7.js";import"./iteratee-D-Wb5O3T.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-B-kQefHO.js";import"./Rectangle-CJtghB38.js";import"./useAnimationId-CzFlcZg8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D1I1WOfB.js";import"./tooltipContext-Cyagw3PL.js";import"./ErrorBarContext-mNLdTt0r.js";import"./activeStyles-C35eZFll.js";import"./SetGraphicalItem-DWzlLDtC.js";import"./getZIndexFromUnknown-Abw0t9DT.js";import"./useEffectiveDataKey-DgH2wrFm.js";import"./useZoomAwareAnimation-q8aUBeoU.js";import"./omit-DrHckUqJ.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
