import{r as f,R as e}from"./iframe-CMgWuG5o.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CkFKIZZp.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DPV77uGV.js";import{C as k}from"./ComposedChart-DfMIWfXV.js";import{X as K}from"./XAxis-jMcaALF_.js";import{L as v}from"./Legend-DmYbVJWh.js";import{B as a}from"./Bar-BA8ATAz-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B1w2pSNC.js";import"./get-DkFe6FfX.js";import"./Label-CWaUQSWw.js";import"./Text-8p0yBSah.js";import"./ZIndexLayer-Bd4ZLqKb.js";import"./index-umjJUOKA.js";import"./index-H1liPWUn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CUM6vVkz.js";import"./redux-toolkit.esm-CROfrdH2.js";import"./axisSelectors-CxEkDYUk.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B8_aERd0.js";import"./tags-1ets24TJ.js";import"./Layer-DFSmJ7gE.js";import"./types-BEG6rAjA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-COfNDnVj.js";import"./index-BF23ZtNP.js";import"./index-Ctf-h0uP.js";import"./RechartsWrapper-D6nUhMKf.js";import"./index-D89kGAbZ.js";import"./fillDefinitions-KNt11l42.js";import"./CartesianChart-BzvurQRP.js";import"./chartDataContext-BHkOk9-2.js";import"./CategoricalChart-D4tEdBfQ.js";import"./Symbols-CFI3BHgp.js";import"./symbol-CVTclEEu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D_M9v0WP.js";import"./Rectangle-CRDpR6Sg.js";import"./useAnimationId-AsQTRg6n.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRIiC2F6.js";import"./tooltipContext-DNSsx0fq.js";import"./ErrorBarContext-ZL4zOdfp.js";import"./activeStyles-DnYskYKf.js";import"./SetGraphicalItem-DfXB_crh.js";import"./getZIndexFromUnknown-Do-U4lzX.js";import"./useEffectiveDataKey-DlOdJhIo.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
