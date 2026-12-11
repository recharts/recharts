import{r as f,R as e}from"./iframe-BM7weDHo.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-IO6Nzp4C.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D1FBxgv-.js";import{C as k}from"./ComposedChart-d33goeI1.js";import{X as K}from"./XAxis-C-ExQ1Wv.js";import{L as v}from"./Legend-cX1dJwFe.js";import{B as a}from"./Bar-CAWZ448C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgEHPig9.js";import"./get-DkFe6FfX.js";import"./Label-CSS3b677.js";import"./Text-DOnwSn6b.js";import"./ZIndexLayer-k2fyCudG.js";import"./index-iE6QB-Kl.js";import"./index-Ct1JNB_A.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B82vuvR8.js";import"./redux-toolkit.esm-Dc8_Cras.js";import"./axisSelectors-DyQKVVRg.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CRxgDbos.js";import"./tags-1ets24TJ.js";import"./Layer-SwOfpa2j.js";import"./types-0SxcE29h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWFRjKn-.js";import"./index-BV3rb3Ie.js";import"./index-OT8niHCP.js";import"./RechartsWrapper-dRVjp4Gh.js";import"./index-BglS5sx6.js";import"./fillDefinitions-SjiVHOJ3.js";import"./CartesianChart-Cf2fOKNh.js";import"./chartDataContext-Cpx_pVvf.js";import"./CategoricalChart-DeDf4oEQ.js";import"./Symbols-B0gCESyj.js";import"./symbol-GyXTtW4R.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C0T4Q9jC.js";import"./Rectangle-CeR7POMQ.js";import"./useAnimationId-CNCF7V8J.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CNZp0s79.js";import"./tooltipContext-DuWBMNqT.js";import"./ErrorBarContext-AVCmo4LK.js";import"./activeStyles-CHr3ul7_.js";import"./SetGraphicalItem-CU6KGWXI.js";import"./getZIndexFromUnknown-C7-KOg3g.js";import"./useEffectiveDataKey-RtPU85lU.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
