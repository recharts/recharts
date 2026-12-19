import{r as f,R as e}from"./iframe-C6bib6iR.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DW32jGzv.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BUDz7m2f.js";import{C as k}from"./ComposedChart-LaVRRTDk.js";import{X as K}from"./XAxis-DhMeNbtD.js";import{L as v}from"./Legend-mP5mN5ZY.js";import{B as a}from"./Bar-C3CcpiPu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-lOtACm-c.js";import"./get-DkFe6FfX.js";import"./Label-ByYHnMYd.js";import"./Text-4e9EJsPR.js";import"./ZIndexLayer-BexQtvJw.js";import"./index-C17quOFm.js";import"./index-dA2KoviY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BvfYfZkZ.js";import"./redux-toolkit.esm-BE-Nx4jR.js";import"./axisSelectors-Cr5_xkvi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-GteiAJvb.js";import"./tags-1ets24TJ.js";import"./Layer-DprsjWbu.js";import"./types-PpyAiVTt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CxpZ1O1X.js";import"./index-OAub5fTd.js";import"./index-BlTwU4dy.js";import"./RechartsWrapper-BcEH1IKH.js";import"./index-Dv4FZQFI.js";import"./fillDefinitions-BQiXExEN.js";import"./CartesianChart-BATr-Cbp.js";import"./chartDataContext-CIc7dPdH.js";import"./CategoricalChart-C8MuSSBj.js";import"./Symbols-D_tOKILT.js";import"./symbol-B9DxOg5g.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-F9jntvb3.js";import"./Rectangle-gjmmZ0hg.js";import"./useAnimationId-CUIL3QB3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DENnJQFI.js";import"./tooltipContext-hvMG6Hsq.js";import"./ErrorBarContext-0aHWCT98.js";import"./activeStyles-BvN9IPaW.js";import"./SetGraphicalItem-C8FQ2_cv.js";import"./getZIndexFromUnknown-q5OxCTpV.js";import"./useEffectiveDataKey-CJKLwxlQ.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
