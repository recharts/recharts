import{r as f,R as e}from"./iframe-DCqZv1mD.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Dz_QcYJL.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BPWzJXJX.js";import{C as k}from"./ComposedChart-CWbEelkK.js";import{X as K}from"./XAxis-D1dDev4d.js";import{L as v}from"./Legend-DynqDC0t.js";import{B as a}from"./Bar-CDU3sqEd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw-HJkfr.js";import"./get-DkFe6FfX.js";import"./Label-CxDFKGX8.js";import"./Text-CWx3oqgm.js";import"./ZIndexLayer-Cd5_NVAu.js";import"./index-reVhAdyc.js";import"./index-BOGTtfKZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CpEVGqXV.js";import"./redux-toolkit.esm-CmZ0AFo5.js";import"./axisSelectors-DKexpeJ7.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DARtbG8i.js";import"./tags-1ets24TJ.js";import"./Layer-CV1i_0xO.js";import"./types-Co7EsoIu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BANnQDmg.js";import"./index-6R_yrG4V.js";import"./index-zWwYEWBT.js";import"./RechartsWrapper-BQNZxPYn.js";import"./index-CtZMxFN8.js";import"./fillDefinitions-BnjcrpeN.js";import"./CartesianChart-BUH98T-d.js";import"./chartDataContext-BeR8GONO.js";import"./CategoricalChart-DWgdSHRZ.js";import"./Symbols-qf58aiGA.js";import"./symbol-C7834vGa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B28XA2Pl.js";import"./Rectangle-B2ZAs4TF.js";import"./useAnimationId-5g03nuKF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BUHVyGDh.js";import"./tooltipContext-DZj_kKsV.js";import"./ErrorBarContext-DFd1DZv5.js";import"./activeStyles-C3Ys_DtN.js";import"./SetGraphicalItem-1aEDOQvH.js";import"./getZIndexFromUnknown-D0UN2TTh.js";import"./useEffectiveDataKey-Dfbbjg3P.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
