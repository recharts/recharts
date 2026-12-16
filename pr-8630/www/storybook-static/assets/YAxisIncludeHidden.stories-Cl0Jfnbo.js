import{r as f,R as e}from"./iframe-1e11vV5p.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-xkatJP-4.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-rFvo2E1D.js";import{C as k}from"./ComposedChart-B6CJQpa0.js";import{X as K}from"./XAxis-CkgvADIq.js";import{L as v}from"./Legend-ChHG_y0s.js";import{B as a}from"./Bar-BYJbZQIU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DI_R2EkP.js";import"./get-DkFe6FfX.js";import"./Label-GtNzAOhP.js";import"./Text-EI2abP9K.js";import"./ZIndexLayer-B4AtOBlt.js";import"./index-DNu5yY4L.js";import"./index-BYhYZVEo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ii9KxPFT.js";import"./redux-toolkit.esm-DEUH5P5M.js";import"./axisSelectors-DDN7KbDW.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CD2QUa3X.js";import"./tags-1ets24TJ.js";import"./Layer-BuT6GNDu.js";import"./types-C8rFaOri.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BPP43T8m.js";import"./index-C0DASCQo.js";import"./index-1wzRIb0H.js";import"./RechartsWrapper-5jzDtKuj.js";import"./index-C2kbPmuE.js";import"./fillDefinitions-Blt02Q5D.js";import"./CartesianChart-9NFy5oYC.js";import"./chartDataContext-_YAR3VwK.js";import"./CategoricalChart-CkjIT04H.js";import"./Symbols-BaZe2wAK.js";import"./symbol-Bfx3ZmSU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Co2BEJkW.js";import"./Rectangle-KhVNXcDJ.js";import"./useAnimationId-BM3_wscp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-1mHfaY4z.js";import"./tooltipContext-D6_sylnZ.js";import"./ErrorBarContext-D43sYYVK.js";import"./activeStyles-DTkgPncn.js";import"./SetGraphicalItem-DAv6DhE2.js";import"./getZIndexFromUnknown-DOWdGEA3.js";import"./useEffectiveDataKey-DDOGJ3QC.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
