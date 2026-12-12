import{r as f,R as e}from"./iframe-BXcSzLAx.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-XjYeifD0.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-KMNx82eO.js";import{C as k}from"./ComposedChart-iw1IMdZY.js";import{X as K}from"./XAxis-S9ghhAcd.js";import{L as v}from"./Legend-C6HTKEfZ.js";import{B as a}from"./Bar-BetbxMPY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./Label-47J30V5t.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./axisSelectors-CxZrvSMu.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-nW3g4Afv.js";import"./tags-1ets24TJ.js";import"./Layer-FnykxLRU.js";import"./types-vhLeJWxK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-D9_QSRIS.js";import"./index-M4MO1_k2.js";import"./RechartsWrapper-CMhpovKc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./Symbols-mrTZezqZ.js";import"./symbol-BDAaJlsq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CwJNzHGc.js";import"./Rectangle-DFchH5gE.js";import"./useAnimationId-DbBbv8xg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DqR354C0.js";import"./tooltipContext-DIcFvs4B.js";import"./ErrorBarContext-C-lk9DRY.js";import"./activeStyles-DNpcMQ7V.js";import"./SetGraphicalItem-HrlZfT0o.js";import"./getZIndexFromUnknown-W84aca13.js";import"./useEffectiveDataKey-C8Z73Jpj.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
