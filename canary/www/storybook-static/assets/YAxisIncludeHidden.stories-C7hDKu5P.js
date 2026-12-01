import{r as f,R as e}from"./iframe-DfjJYGTg.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Biav-Mvg.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CQfMCuhH.js";import{C as k}from"./ComposedChart-BVnh8Ms2.js";import{X as K}from"./XAxis-BMPNbOzF.js";import{L as v}from"./Legend-tBCktTLq.js";import{B as a}from"./Bar-DiouxIS9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DjQa5-w1.js";import"./get-cmkoey9f.js";import"./Label-D6kZGfa2.js";import"./Text-Do_eUkW_.js";import"./ZIndexLayer-Dk3-x2Da.js";import"./index-DLiVfZ2W.js";import"./index-BxvR_YGV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_7AGvaHa.js";import"./redux-toolkit.esm-Dja2qD2Z.js";import"./axisSelectors-DCRV_GaE.js";import"./diverging-CxCxHG5r.js";import"./CartesianAxis-BtcnveBE.js";import"./Layer-S1buH47x.js";import"./types-BfWLb-1E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D_HV0mkP.js";import"./index-DiR3BzbP.js";import"./index-Bkh14Vbm.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C7dktUaY.js";import"./index-Cx4rkML3.js";import"./fillDefinitions-0UAh8ZQW.js";import"./CartesianChart-Bil_lTjC.js";import"./chartDataContext-BO9a12oX.js";import"./CategoricalChart-C64VISuP.js";import"./Symbols-CQGkd0Qp.js";import"./symbol-DduyAikt.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D4DI2p5W.js";import"./uniqBy-DRtmFKK2.js";import"./iteratee-B7MsWR_D.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CPJmlH2W.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BMG0z877.js";import"./useAnimationId-CjdXgNhN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuLsyNRh.js";import"./tooltipContext-DHQu5P6w.js";import"./ErrorBarContext-BYPKjOnh.js";import"./activeStyles-DLg0t3p_.js";import"./SetGraphicalItem-DtvPyFE2.js";import"./getZIndexFromUnknown-BzOGEeNU.js";import"./useEffectiveDataKey-r_8cXpYw.js";import"./useZoomAwareAnimation-DS4iTHme.js";import"./omit-BOmcUpw7.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
