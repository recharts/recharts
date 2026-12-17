import{r as f,R as e}from"./iframe-l25xA_-Q.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CgJAv6An.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DJs9DZNb.js";import{C as k}from"./ComposedChart-DEOu3Kx8.js";import{X as K}from"./XAxis-BgFpB8C_.js";import{L as v}from"./Legend-ChpvG3jY.js";import{B as a}from"./Bar-Cru5cB0a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./Label-B2JfdqQ4.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./axisSelectors-BdX5h_6K.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BTl06NAI.js";import"./tags-1ets24TJ.js";import"./Layer-BTKKQllw.js";import"./types-DGciVoIG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./RechartsWrapper-RLsDUIUB.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./Symbols-L8HsEYFO.js";import"./symbol-DAvGlOoB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D-IcUvbx.js";import"./Rectangle-IkXxJMq_.js";import"./useAnimationId-C9cVYVIX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CkepyH_t.js";import"./tooltipContext-DFXknVFm.js";import"./ErrorBarContext-qkfxyG9y.js";import"./activeStyles-CCbPGDhH.js";import"./SetGraphicalItem-BZEiu7l3.js";import"./getZIndexFromUnknown-vMc1khQp.js";import"./useEffectiveDataKey-DSz1yUNk.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
