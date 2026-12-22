import{r as f,R as e}from"./iframe-DCVTFYX_.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CkUSjgth.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BGW7ELz4.js";import{C as k}from"./ComposedChart-BW9Nz9rN.js";import{X as K}from"./XAxis-B0Hs5FVf.js";import{L as v}from"./Legend-H5ZjRT9S.js";import{B as a}from"./Bar-lcuWhJeQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4YZDvsh.js";import"./get-DkFe6FfX.js";import"./Label-DycR5tST.js";import"./Text-DU35r4FW.js";import"./ZIndexLayer-Cwvl0H9i.js";import"./index-CydQ8SA1.js";import"./index-DDM0-uz0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DHy8mAKM.js";import"./redux-toolkit.esm-GaI_7wGt.js";import"./axisSelectors-DQdNc5Ep.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DSv7ghDs.js";import"./tags-1ets24TJ.js";import"./Layer-Cq90MSfn.js";import"./types-ftZUL_0K.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtoriLfj.js";import"./index-D5MxPDZI.js";import"./index-IM1f3JEB.js";import"./RechartsWrapper-DKWj7cOh.js";import"./index-CFPSPo6u.js";import"./fillDefinitions-D6ib6rmC.js";import"./CartesianChart-RtP0XheY.js";import"./chartDataContext-zOl_1KDK.js";import"./CategoricalChart-GGy14c_q.js";import"./Symbols-DI6aMleZ.js";import"./symbol-JfJ10Ek7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-T_ECBS90.js";import"./Rectangle-h9Al9Ljj.js";import"./useAnimationId-CWHETSvI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DQLLwCB9.js";import"./tooltipContext-CQ2ioCdC.js";import"./ErrorBarContext-ChMiWx1U.js";import"./activeStyles-M_G675d7.js";import"./SetGraphicalItem-CRWy_iHk.js";import"./getZIndexFromUnknown-ax7cvV3X.js";import"./useEffectiveDataKey-arRSMm60.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
