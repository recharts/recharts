import{r as f,R as e}from"./iframe-B4VaDLo7.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D_H5RAR_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bazk8ZMh.js";import{C as k}from"./ComposedChart-B7SQrXoG.js";import{X as K}from"./XAxis--b8Ez9nY.js";import{L as v}from"./Legend-DfVv0HBK.js";import{B as a}from"./Bar-CnE7Kw-0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6Hri0rmP.js";import"./get-DkFe6FfX.js";import"./Label-B6aV7KtY.js";import"./Text-DpXmF8v7.js";import"./ZIndexLayer-_yh5gUIz.js";import"./index-DFNh3km4.js";import"./index-Cmv5wrmC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DVrhcgKF.js";import"./redux-toolkit.esm-6WEJQ0Ak.js";import"./axisSelectors-Df4OKw-z.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DNvPG37n.js";import"./tags-1ets24TJ.js";import"./Layer-CqRf6enH.js";import"./types-NHnJbH7d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B-5rRkbA.js";import"./index-CHToGO6S.js";import"./index-p-9XVVvU.js";import"./RechartsWrapper-6gobJBhS.js";import"./index-CtlU75i6.js";import"./fillDefinitions-DmLcJXof.js";import"./CartesianChart-BCrTHizp.js";import"./chartDataContext-iHVBmXM2.js";import"./CategoricalChart-wla3esYU.js";import"./Symbols-cNvqKZpS.js";import"./symbol-CmDu2cpo.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CZ505khy.js";import"./Rectangle-YTjQ6djr.js";import"./useAnimationId-BFssd95Z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfxMDZs-.js";import"./tooltipContext-CNoPcIZS.js";import"./ErrorBarContext-Dh3KFoxM.js";import"./activeStyles-cMcUsuRo.js";import"./SetGraphicalItem-CV67XRAC.js";import"./getZIndexFromUnknown-BdJZFXGY.js";import"./useEffectiveDataKey-AecVoexH.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
