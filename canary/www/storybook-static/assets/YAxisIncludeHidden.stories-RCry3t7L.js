import{r as f,R as e}from"./iframe-ictCHNyT.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C9bzC0o9.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DjYUX2iu.js";import{C as k}from"./ComposedChart-heQios23.js";import{X as K}from"./XAxis-DQOIvRSX.js";import{L as v}from"./Legend-BAhl1GAC.js";import{B as a}from"./Bar-DEdxl17G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiASaG_G.js";import"./get-DkFe6FfX.js";import"./Label-FKm0yEkx.js";import"./Text-BoA2heJz.js";import"./ZIndexLayer-7R_G3qA3.js";import"./index-DPK2Svme.js";import"./index-E0gFRcaH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CXjsaT0h.js";import"./redux-toolkit.esm-BGOzl3iC.js";import"./axisSelectors-KIYJiDBK.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D8kND-Zu.js";import"./tags-1ets24TJ.js";import"./Layer-BLL7Rb2N.js";import"./types-DYHgoH3P.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1K0sGoCN.js";import"./index-CAyFqS-w.js";import"./index-6l9UZB18.js";import"./RechartsWrapper-VRA9jgHl.js";import"./index-Bq3d8nIh.js";import"./fillDefinitions-BAel5jiD.js";import"./CartesianChart-CdLpSKnH.js";import"./chartDataContext-5bjR7VoJ.js";import"./CategoricalChart-BRSVDJll.js";import"./Symbols-DZE2Zsex.js";import"./symbol-DM-dVgOs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DV46PUOK.js";import"./Rectangle-BW5LQ27D.js";import"./useAnimationId-QmEGd9NW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DoSE4D0M.js";import"./tooltipContext-BaGuyrq_.js";import"./ErrorBarContext-IKgsXnDv.js";import"./activeStyles-Bw51hVMV.js";import"./SetGraphicalItem-2i9Bnl__.js";import"./getZIndexFromUnknown-CZW0pOI7.js";import"./useEffectiveDataKey-Qoctu4jF.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
