import{r as f,R as e}from"./iframe-DZINKfPY.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Bgb9ij7T.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CFaVavg0.js";import{C as k}from"./ComposedChart-BdIEGLkQ.js";import{X as K}from"./XAxis-CqQUz6SE.js";import{L as v}from"./Legend-CwLZmuyA.js";import{B as a}from"./Bar-D9Vcpd01.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-x2m14igr.js";import"./get-DleaNqK5.js";import"./Label-BeKYLepr.js";import"./Text-D5gzQGih.js";import"./ZIndexLayer-BiHjJTQe.js";import"./index-Qs4YxE0o.js";import"./index-Df4IvVd9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BnZAt-6F.js";import"./redux-toolkit.esm-s_TalxOt.js";import"./axisSelectors-BH6mfSLi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D-kaDzjn.js";import"./Layer-CfD2Veag.js";import"./types-D1Qu4GYC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-kaiLoZE8.js";import"./index-D0TIAMDo.js";import"./index-fvwtUHQH.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-BUR_mbAO.js";import"./index-CHouF2X6.js";import"./fillDefinitions-BVZWrUf4.js";import"./CartesianChart-CIwHkm9F.js";import"./chartDataContext-DRlG8uud.js";import"./CategoricalChart-BDXGPVLM.js";import"./Symbols-B2FvqL9D.js";import"./symbol-fpNLalrN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-sPy5urH7.js";import"./Rectangle-DHn47sG-.js";import"./useAnimationId-CoFmrZej.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bb8xpV0p.js";import"./tooltipContext-gbVtB1U8.js";import"./ErrorBarContext-eUAS_jS5.js";import"./activeStyles-5_EzUruF.js";import"./SetGraphicalItem-DbD8APbb.js";import"./getZIndexFromUnknown-W0NjRM4q.js";import"./useEffectiveDataKey-CsRoPRzI.js";import"./useZoomAwareAnimation-D_1YHVO0.js";import"./omit-DSy9Qmaf.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
