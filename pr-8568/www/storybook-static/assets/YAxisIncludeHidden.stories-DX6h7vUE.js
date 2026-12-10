import{r as f,R as e}from"./iframe-Cd3IroW9.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DtR5Nbwm.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-OZxzAI_J.js";import{C as k}from"./ComposedChart-fylfHklR.js";import{X as K}from"./XAxis-DHbE7yYL.js";import{L as v}from"./Legend-CWbqqTjJ.js";import{B as a}from"./Bar-C_3p2V_q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./Label-Cug3oAzD.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-g-1zm_33.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./axisSelectors-u_sVkHV_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis--kyVUkLs.js";import"./tags-1ets24TJ.js";import"./Layer-DamsfFTk.js";import"./types-C8Y1cOWE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-Dt8EMGkE.js";import"./index-DZxnSg28.js";import"./RechartsWrapper-DaX_7MM9.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./Symbols-yKhT1X01.js";import"./symbol-Ae2PjjvW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CRFM24Zt.js";import"./Rectangle-CbLgTkvs.js";import"./useAnimationId-7Vq5ZJlr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C1FUChjw.js";import"./tooltipContext-S5m-wTXP.js";import"./ErrorBarContext-BLltJtYD.js";import"./activeStyles-BFEJh4cd.js";import"./SetGraphicalItem-fm-Wa8PA.js";import"./getZIndexFromUnknown-kDfGbgkg.js";import"./useEffectiveDataKey-CQFZ5wVa.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
