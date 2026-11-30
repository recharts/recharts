import{r as f,R as e}from"./iframe-CRVzBHIe.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-D8BAYk9w.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DYV5QE0E.js";import{C as k}from"./ComposedChart-BEYJ9xwK.js";import{X as K}from"./XAxis-Dqj6BWpc.js";import{L as v}from"./Legend-CHYpNIMm.js";import{B as a}from"./Bar-Keo0Z4Q_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Co53MPaT.js";import"./get-CjriyByo.js";import"./Label-Mi0dpLkI.js";import"./Text-DE-pSbUC.js";import"./ZIndexLayer-ZKIw38Jh.js";import"./index-BlrGY79x.js";import"./index-Do4luDP2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-b45e8n48.js";import"./redux-toolkit.esm-BcjMS105.js";import"./axisSelectors-CjgwW6n_.js";import"./diverging-CkB1qrzk.js";import"./CartesianAxis-DYHaeUos.js";import"./Layer-rlRP3_wE.js";import"./types-eRWEAc-i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-p328axix.js";import"./index-CwtZ9VWt.js";import"./index-Bdu0HKMr.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-dSfXBTip.js";import"./index-7KCWF8db.js";import"./fillDefinitions-BK060FQf.js";import"./CartesianChart-Ckv4jqoR.js";import"./chartDataContext-BCoYy4AC.js";import"./CategoricalChart-q8FG1kgl.js";import"./Symbols-HA8-aPzu.js";import"./symbol-DTg4GWSM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CpnlQU_a.js";import"./uniqBy-DLzmFNob.js";import"./iteratee-Bhd00t-_.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-CzZb3Rgb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-7BQeYa5M.js";import"./useAnimationId-BHht8feP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DUvmWm-n.js";import"./tooltipContext-BV2Nuljb.js";import"./ErrorBarContext-CFrU88TG.js";import"./activeStyles-BeiT-ThU.js";import"./SetGraphicalItem-2-IyUkBS.js";import"./getZIndexFromUnknown-BIyepzj7.js";import"./useEffectiveDataKey-DM4THRn0.js";import"./omit-Fk_U1la5.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
