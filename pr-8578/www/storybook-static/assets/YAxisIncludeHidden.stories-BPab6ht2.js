import{r as f,R as e}from"./iframe-BEGKlIO_.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B0DSs-ud.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BRs4IkVV.js";import{C as k}from"./ComposedChart-DCsjzBIJ.js";import{X as K}from"./XAxis-CVyMCMXl.js";import{L as v}from"./Legend-sGWkPihJ.js";import{B as a}from"./Bar-DNMpnE9D.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./Label-DFw6j8cP.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./axisSelectors-UFlVK4DI.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B7GHxSD3.js";import"./tags-1ets24TJ.js";import"./Layer-ChirSrg-.js";import"./types-BWgV5Wry.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./RechartsWrapper-DNGuAdaw.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BMvQ898V.js";import"./Rectangle-B02pouTK.js";import"./useAnimationId-SA_uEYq1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./tooltipContext-srilM0sz.js";import"./ErrorBarContext-j_jS2hQr.js";import"./activeStyles-Dn5-kupk.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./getZIndexFromUnknown-4nGLLTYP.js";import"./useEffectiveDataKey-B0joIjHg.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
