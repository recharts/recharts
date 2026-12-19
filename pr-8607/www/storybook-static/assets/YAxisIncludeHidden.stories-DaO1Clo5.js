import{r as f,R as e}from"./iframe-QX-bQRsU.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CRFN8kf0.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DEGv2dDo.js";import{C as k}from"./ComposedChart-DFniAMXk.js";import{X as K}from"./XAxis-CqzKjEa9.js";import{L as v}from"./Legend-zIErKcXh.js";import{B as a}from"./Bar-CfXCPZ1a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-uHapTr83.js";import"./get-DkFe6FfX.js";import"./Label-6akp9AwF.js";import"./Text-3yCeb6WP.js";import"./ZIndexLayer-BLROuyEU.js";import"./index-DsljJ1a8.js";import"./index-CHJp3GS-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-nw-DU_r8.js";import"./redux-toolkit.esm-CHCSlcbQ.js";import"./axisSelectors-CwCpZfMO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C1ydxxop.js";import"./tags-1ets24TJ.js";import"./Layer-PG0n9F4U.js";import"./types-B4tkb_c1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BgUDZIn1.js";import"./index-XYgcbepz.js";import"./index-BlDslW80.js";import"./RechartsWrapper-BxThTVOI.js";import"./index-Cni-jCcN.js";import"./fillDefinitions-DB49e9J3.js";import"./CartesianChart-DYrwJXPl.js";import"./chartDataContext-GGEwBszj.js";import"./CategoricalChart-9il-ZWIq.js";import"./Symbols-Bt0W_aga.js";import"./symbol-CDa_0UUA.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CkLM9C4Q.js";import"./Rectangle-C10dcVnc.js";import"./useAnimationId-D9GnBv9l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CDIa3G6s.js";import"./tooltipContext-Bklt0Wn4.js";import"./ErrorBarContext-CZIKqM99.js";import"./activeStyles-CLOKCw78.js";import"./SetGraphicalItem-CXoqBTFe.js";import"./getZIndexFromUnknown-Cd1Vr0E2.js";import"./useEffectiveDataKey-CVP1cgNe.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
