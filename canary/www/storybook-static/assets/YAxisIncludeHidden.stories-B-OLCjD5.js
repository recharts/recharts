import{r as f,R as e}from"./iframe-eiwuS-G-.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CS62Ub-o.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-K8lktIyL.js";import{C as k}from"./ComposedChart-Blvffqwg.js";import{X as K}from"./XAxis-COBp0ta6.js";import{L as v}from"./Legend-RxDW_iEB.js";import{B as a}from"./Bar-D5w7OI4k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-wVhCKWfN.js";import"./get-DkFe6FfX.js";import"./Label-DE370Fx0.js";import"./Text-DszJS5uA.js";import"./ZIndexLayer-B1R2P-kc.js";import"./index-Dpg0ZOZM.js";import"./index-DHPzZhU4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CeD5BhBM.js";import"./redux-toolkit.esm-fvDXqqBA.js";import"./axisSelectors-DNvo85Bi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Baknzsjc.js";import"./tags-1ets24TJ.js";import"./Layer-BJNg3O-f.js";import"./types-CgxT86NL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DI5saaH-.js";import"./index-VDn1qscx.js";import"./index-D9cfwfgp.js";import"./RechartsWrapper-CtOKEOJo.js";import"./index-Ban1bYjp.js";import"./fillDefinitions-DmfJlNrY.js";import"./CartesianChart-DHFKT9fu.js";import"./chartDataContext-Z71RI9p3.js";import"./CategoricalChart-COQgXCrX.js";import"./Symbols-5PpEwMt7.js";import"./symbol-DAYgarYJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DOdTyVM5.js";import"./Rectangle-Ch1UwM-V.js";import"./useAnimationId-DtrrQbeZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BV0geR-4.js";import"./tooltipContext-BrOFYcRh.js";import"./ErrorBarContext-BADiBCbY.js";import"./activeStyles-DWfgxWxH.js";import"./SetGraphicalItem-BQJTn6Ww.js";import"./getZIndexFromUnknown-BQKJ2Ggb.js";import"./useEffectiveDataKey-DWX8YxUr.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
