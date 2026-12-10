import{r as f,R as e}from"./iframe-D40O-wjr.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CQHihiq2.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BhUcgJ6J.js";import{C as k}from"./ComposedChart-Bozf8Vjv.js";import{X as K}from"./XAxis-DLuchv_V.js";import{L as v}from"./Legend-C2U22eID.js";import{B as a}from"./Bar-CiCFSyng.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXgBZ3CW.js";import"./get-DkFe6FfX.js";import"./Label-DvSJ1MAe.js";import"./Text-QPI2lbTJ.js";import"./ZIndexLayer-Dj1imSSw.js";import"./index-Curkt-lX.js";import"./index-C9d8XSTY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B2oj8AA0.js";import"./redux-toolkit.esm-BkF9H2FT.js";import"./axisSelectors-DlGrGC91.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DLyx57xM.js";import"./tags-1ets24TJ.js";import"./Layer-B1jguOSM.js";import"./types-D4l3rQ64.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CG-tNfIN.js";import"./index-C6BliaPd.js";import"./index-3HBkT2WV.js";import"./RechartsWrapper-BrfIaSOD.js";import"./index-C21tSE_O.js";import"./fillDefinitions-DVDd3l2T.js";import"./CartesianChart-rLdqA2vX.js";import"./chartDataContext-BKJG-f9w.js";import"./CategoricalChart-dO4V8qkQ.js";import"./Symbols-1Uepkjvq.js";import"./symbol-C6KzaWa9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cyd_n6j_.js";import"./Rectangle-CMLpG_bl.js";import"./useAnimationId-Bry2zIu8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Jw_aQvyV.js";import"./tooltipContext-C5O6HK2E.js";import"./ErrorBarContext-Bo_UitSA.js";import"./activeStyles-CDAyN_jb.js";import"./SetGraphicalItem-Ca2afske.js";import"./getZIndexFromUnknown-BUh2t3fy.js";import"./useEffectiveDataKey-Bty1FuBK.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
