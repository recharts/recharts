import{r as f,R as e}from"./iframe-CeBSPN2k.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BkpbR7ri.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CNF7LnS9.js";import{C as k}from"./ComposedChart-BvDnlxZ1.js";import{X as K}from"./XAxis-Ip5X4z8P.js";import{L as v}from"./Legend-TMHnovpo.js";import{B as a}from"./Bar-BxRkRHPU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DwKaKvMY.js";import"./get-CjriyByo.js";import"./Label-CjqfcY4K.js";import"./Text-CqPKqPuy.js";import"./ZIndexLayer-C_tCT1Fa.js";import"./index-Bl54J6EG.js";import"./index-De1j8qoC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFnsOqNj.js";import"./redux-toolkit.esm-DdTJZi84.js";import"./axisSelectors-C_RL99PO.js";import"./diverging-BgO_6jTK.js";import"./CartesianAxis-BFsOrEW5.js";import"./Layer-BRPsRbiC.js";import"./types-CGZ84FAo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cw4G7JA2.js";import"./index-hQo36zuL.js";import"./index-DFlSSHrO.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-5HwbiqPa.js";import"./index-DORPo9Ku.js";import"./fillDefinitions-CUF6CvXR.js";import"./CartesianChart-facdaC6T.js";import"./chartDataContext-CXqWIfVb.js";import"./CategoricalChart-CRNa2_fh.js";import"./Symbols-BLqGiype.js";import"./symbol-CMqzKNCe.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-4Ij2rA6_.js";import"./uniqBy-C--pq_d-.js";import"./iteratee-D66VOrow.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-B4ZCveqy.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BFilvmLQ.js";import"./useAnimationId-DJF3lGVU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-hVusciCH.js";import"./tooltipContext-BqZO-mu6.js";import"./ErrorBarContext-DSFQjAKN.js";import"./activeStyles-BwJNqIGI.js";import"./SetGraphicalItem-II_A6bNU.js";import"./getZIndexFromUnknown-DpfjQRxl.js";import"./useEffectiveDataKey-De-0gloK.js";import"./omit-CA1dlR8G.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
