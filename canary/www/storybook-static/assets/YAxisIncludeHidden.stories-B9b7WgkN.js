import{r as f,R as e}from"./iframe-DgYM2KQX.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BVHk4WLc.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bjjiaa_a.js";import{C as k}from"./ComposedChart-B4cvsVn6.js";import{X as K}from"./XAxis-C7HtWzBz.js";import{L as v}from"./Legend-CxXGb6Fn.js";import{B as a}from"./Bar-DkFHtYW8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GHJIaQe1.js";import"./get-DkFe6FfX.js";import"./Label-BxMT_5yV.js";import"./Text-BTXJbaZm.js";import"./ZIndexLayer-NOZwYfUG.js";import"./index-JRvaTR9M.js";import"./index-yM5LFt0C.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COsv2M-o.js";import"./redux-toolkit.esm-BmJbBYvn.js";import"./axisSelectors-DZxAFpdl.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-QYOsP2aY.js";import"./tags-1ets24TJ.js";import"./Layer-V61gCekb.js";import"./types-BNfxE57L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D_ZLAqqK.js";import"./index-CjpKwtgP.js";import"./index-DcAsfbMH.js";import"./RechartsWrapper-CyoTGpVo.js";import"./index-CIjwSYkz.js";import"./fillDefinitions-BJlM0FNl.js";import"./CartesianChart-BtwyPbQ3.js";import"./chartDataContext-C2GH7kcv.js";import"./CategoricalChart-COAZRC1O.js";import"./Symbols-D6SQ7hAy.js";import"./symbol-Bwu5VOiT.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-LKn8zSQ7.js";import"./Rectangle-CYeDKGPB.js";import"./useAnimationId-DYU6hPQB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-De-lLeLX.js";import"./tooltipContext-BUH93LjF.js";import"./ErrorBarContext-Bpkyvmmw.js";import"./activeStyles-CH5FLZCQ.js";import"./SetGraphicalItem-CQhvMXAa.js";import"./getZIndexFromUnknown-DPCj2PhC.js";import"./useEffectiveDataKey-B-8YX-CW.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
