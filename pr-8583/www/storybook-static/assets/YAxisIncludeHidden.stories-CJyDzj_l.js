import{r as f,R as e}from"./iframe-BCSeGXH-.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DMNZBjkB.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BsLI28d2.js";import{C as k}from"./ComposedChart-DZeYvfzz.js";import{X as K}from"./XAxis-BAc2fKcs.js";import{L as v}from"./Legend-DYB5FF2c.js";import{B as a}from"./Bar-tQXzUc_P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C1FTWPv8.js";import"./get-DkFe6FfX.js";import"./Label-BVkLvt1k.js";import"./Text-CAa9_-mN.js";import"./ZIndexLayer-BvtYzSGt.js";import"./index-nJpALAPJ.js";import"./index-CN-7q8K-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CuuXhQkS.js";import"./redux-toolkit.esm-DRCgzMSh.js";import"./axisSelectors-BLLpQPwB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-QvGKuGSv.js";import"./tags-1ets24TJ.js";import"./Layer-DSQHAp76.js";import"./types-BhYsPHJf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWZ5D3nw.js";import"./index-Bo5YB0HF.js";import"./index-B4pkJZky.js";import"./RechartsWrapper-BzNRmi5s.js";import"./index-CsXjfxL8.js";import"./fillDefinitions-EzdXQGaD.js";import"./CartesianChart-CLuV8LN2.js";import"./chartDataContext-BxajOORo.js";import"./CategoricalChart-DVAFXxZT.js";import"./Symbols-BCOCoyME.js";import"./symbol-BC9nP4je.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BMQy8YoN.js";import"./Rectangle-MMclDQU8.js";import"./useAnimationId-D6ntiiDx.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B1ky8bse.js";import"./tooltipContext-DBGEnNcO.js";import"./ErrorBarContext-lZafSI9S.js";import"./activeStyles-YJNcFyvu.js";import"./SetGraphicalItem-s-qMPmtE.js";import"./getZIndexFromUnknown-CWAtDMGg.js";import"./useEffectiveDataKey-DoImFCMH.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
