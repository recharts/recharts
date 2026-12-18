import{r as f,R as e}from"./iframe-CEDAM_OW.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D5w221WG.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DUvt0908.js";import{C as k}from"./ComposedChart-DHyyxp8e.js";import{X as K}from"./XAxis-BUElD5q2.js";import{L as v}from"./Legend-BPvCRh78.js";import{B as a}from"./Bar-BnR8d6oe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CwrLkfpR.js";import"./get-DkFe6FfX.js";import"./Label-CFPndJbr.js";import"./Text-DnvPUf2T.js";import"./ZIndexLayer-DAS3_ORk.js";import"./index-BYUN4rDX.js";import"./index-adxZvUT6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CkTTsWR7.js";import"./redux-toolkit.esm-D6EPPgnO.js";import"./axisSelectors-pcMUuXJx.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BhQd_Ml9.js";import"./tags-1ets24TJ.js";import"./Layer-DMhnn03c.js";import"./types-eJ8ViW_u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWblgyTL.js";import"./index-BdLHdyCo.js";import"./index-Dz06u99i.js";import"./RechartsWrapper-Dzo2Y5Fn.js";import"./index-DAXjGHJ9.js";import"./fillDefinitions-8KuVGW6F.js";import"./CartesianChart-DKxQvnux.js";import"./chartDataContext-GKY-aOqG.js";import"./CategoricalChart-CWg98kt3.js";import"./Symbols-BTqIZlOH.js";import"./symbol-CVxmN9mb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-9HYcITcs.js";import"./Rectangle-BwiUXSbR.js";import"./useAnimationId-CX4FsxfV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D5RrendE.js";import"./tooltipContext-CaO44_xX.js";import"./ErrorBarContext-BYAZ02Cu.js";import"./activeStyles-DcrVcg1A.js";import"./SetGraphicalItem-D9MiaKKb.js";import"./getZIndexFromUnknown-D4X23a0d.js";import"./useEffectiveDataKey-26l42tJg.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
