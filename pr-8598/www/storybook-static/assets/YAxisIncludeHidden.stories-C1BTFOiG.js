import{r as f,R as e}from"./iframe-DuAyNm1K.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-GPUYRCsh.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CP3MoM8z.js";import{C as k}from"./ComposedChart-DlOWasSJ.js";import{X as K}from"./XAxis-kMitdb1l.js";import{L as v}from"./Legend-DbvDSCOQ.js";import{B as a}from"./Bar-DRZALs-L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bue2f2x6.js";import"./get-DkFe6FfX.js";import"./Label-BG0sEBzK.js";import"./Text-B81yGJgP.js";import"./ZIndexLayer-opH3zh86.js";import"./index-Bfzqe5_n.js";import"./index-CjyYuz9O.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-JJSreeeT.js";import"./redux-toolkit.esm-CbSrJKB6.js";import"./axisSelectors-DHwWGFIi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B6BKAtZn.js";import"./tags-1ets24TJ.js";import"./Layer-BUidkAQR.js";import"./types-iLWepYkm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DmniwXw5.js";import"./index-BbstxesM.js";import"./index-DD3dXyjw.js";import"./RechartsWrapper-Zuxoc6d3.js";import"./index-DRUKo1Q8.js";import"./fillDefinitions-C26FTl7v.js";import"./CartesianChart-DDrZ6voJ.js";import"./chartDataContext-DlQfdss8.js";import"./CategoricalChart-ZWKITlFJ.js";import"./Symbols-Cps6XVdX.js";import"./symbol-CqlaZ00T.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DRuUEw6j.js";import"./Rectangle-BPrqH6L6.js";import"./useAnimationId-Bf4GC6Sw.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D8CR-iv2.js";import"./tooltipContext-Bzm5-39q.js";import"./ErrorBarContext-Ca_vrW_J.js";import"./activeStyles-oWhuhsAj.js";import"./SetGraphicalItem-DFvWloCj.js";import"./getZIndexFromUnknown-UJWaDKB0.js";import"./useEffectiveDataKey-Bl2BtARS.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
