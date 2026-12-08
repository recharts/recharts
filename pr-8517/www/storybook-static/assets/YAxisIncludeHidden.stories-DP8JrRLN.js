import{r as f,R as e}from"./iframe--DsuA8we.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CmM42ySO.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DeolDbkW.js";import{C as k}from"./ComposedChart-BB8t0mTk.js";import{X as K}from"./XAxis-DilDC2VP.js";import{L as v}from"./Legend-DjPYfzgE.js";import{B as a}from"./Bar-CEx1qPWa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgPBpJdW.js";import"./get-cmkoey9f.js";import"./Label-ec-Tk8zz.js";import"./Text-BGnsH_xF.js";import"./ZIndexLayer-BjJzFe0F.js";import"./index-boW6wX-Y.js";import"./index-79AMz95e.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DX3x5WXm.js";import"./redux-toolkit.esm-DgHeTGfL.js";import"./axisSelectors-CimkkmBG.js";import"./diverging-B6DmXYlu.js";import"./CartesianAxis-BjT8yFxZ.js";import"./Layer-u2pcuxJ9.js";import"./types-CF4tD60p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dfv3guMu.js";import"./index-B7Vr9s4s.js";import"./index-BECvgV1W.js";import"./RechartsWrapper-7T6Xpqqi.js";import"./index-2k5LRUgi.js";import"./fillDefinitions-BchCuhew.js";import"./CartesianChart-BRBgJiGX.js";import"./chartDataContext-CKGo_OJS.js";import"./CategoricalChart-BbTzq1A3.js";import"./Symbols-qlOYPnZ6.js";import"./symbol-BiEVTujK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-mQVKxjql.js";import"./uniqBy-l7ASEH2k.js";import"./iteratee-JEjRPrrF.js";import"./isArguments-B17H6Pa6.js";import"./dataEntryStyles-BKY6Vc7I.js";import"./Rectangle-CbH7LpLy.js";import"./useAnimationId-DkDYWFs9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CcAlL5K0.js";import"./tooltipContext-Dh8mRkhf.js";import"./ErrorBarContext-ClNoicVr.js";import"./activeStyles-qj3xyEPJ.js";import"./SetGraphicalItem-BqREqaJc.js";import"./getZIndexFromUnknown-CBfJD5hO.js";import"./useEffectiveDataKey-Bgutl-q6.js";import"./useZoomAwareAnimation-XiW9nHiI.js";import"./omit-vqHHQunq.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
