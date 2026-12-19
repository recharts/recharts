import{r as f,R as e}from"./iframe-Dny54qar.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DBbnAFfr.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CKwOp7a8.js";import{C as k}from"./ComposedChart-CgZAynu0.js";import{X as K}from"./XAxis-otBuYWEA.js";import{L as v}from"./Legend-C5-Yg7lG.js";import{B as a}from"./Bar-PPlY9M6h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CBIwPB2i.js";import"./get-DkFe6FfX.js";import"./Label-BT3IJ1HC.js";import"./Text-C-prtLPF.js";import"./ZIndexLayer-DIj6FLvO.js";import"./index-CQeBt0Qp.js";import"./index-BeudN6lf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CZgRit3B.js";import"./redux-toolkit.esm-DYYITQ74.js";import"./axisSelectors-BEjWoCu7.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DdLfRC_i.js";import"./tags-1ets24TJ.js";import"./Layer-D1PxC9tQ.js";import"./types-DdLpoW3_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-4TccMNMi.js";import"./index-BAI5l1bp.js";import"./index-m4-HPrGi.js";import"./RechartsWrapper-C8nIHdEM.js";import"./index-B_FhtDwT.js";import"./fillDefinitions-DHVBlL3e.js";import"./CartesianChart-ByHwD3Yy.js";import"./chartDataContext-BKiowa_y.js";import"./CategoricalChart-DPejQ982.js";import"./Symbols-BZBXkgce.js";import"./symbol-Bec7sHhx.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CuqdZv5D.js";import"./Rectangle-DwW3bVEa.js";import"./useAnimationId-Dl_ucOQh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-1ceXnKHR.js";import"./tooltipContext-B5YgfITg.js";import"./ErrorBarContext-Dgb4jvTl.js";import"./activeStyles-A5B8H3Fj.js";import"./SetGraphicalItem-Dm5ey-2x.js";import"./getZIndexFromUnknown-GretH-7z.js";import"./useEffectiveDataKey-B9ThkuSK.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
