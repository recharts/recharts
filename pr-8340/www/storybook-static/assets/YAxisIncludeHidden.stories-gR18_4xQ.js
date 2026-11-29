import{r as f,R as e}from"./iframe-BFYJs7_m.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BrEcTmCW.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CmpLA5XD.js";import{C as k}from"./ComposedChart-B5mTb_t6.js";import{X as K}from"./XAxis-CCnRfWgP.js";import{L as v}from"./Legend-BFowlZ9M.js";import{B as a}from"./Bar-g_RpKCMq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./Label-BjXA11F8.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-mhK5QntG.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./axisSelectors-CJT5Kt-p.js";import"./diverging-s0n6BGcV.js";import"./CartesianAxis-C7gYA77s.js";import"./Layer-huD2PsLK.js";import"./types-DFkTuOES.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-Df-UvbfW.js";import"./index-CmkCJwKJ.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-R6Nsloj4.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./Symbols-ASSD5zA5.js";import"./symbol-CvPmmeSJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DUOrqE_I.js";import"./uniqBy-D59cO64u.js";import"./iteratee-g0z7AesN.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BRFKiO0e.js";import"./useAnimationId-ClqpbCbW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./tooltipContext-DCwqRZ9c.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./activeStyles-Db50eKfR.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./getZIndexFromUnknown-x0JFWgUO.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./omit-Dr_zaCnt.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
