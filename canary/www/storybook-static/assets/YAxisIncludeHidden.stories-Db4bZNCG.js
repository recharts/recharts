import{r as f,R as e}from"./iframe-C6c2jB4L.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-U_qp_yDM.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Drbx3gdw.js";import{C as k}from"./ComposedChart-B6sj2API.js";import{X as K}from"./XAxis-BV5skYy-.js";import{L as v}from"./Legend-DuPRih2G.js";import{B as a}from"./Bar-DPSeHHXE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCJT5tWV.js";import"./get-DleaNqK5.js";import"./Label-DOo6hl5R.js";import"./Text-BLN3vRfk.js";import"./ZIndexLayer-Bnuxg1fH.js";import"./index-BuVqOJyZ.js";import"./index-BtI3Y_pd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cvkhr-wI.js";import"./redux-toolkit.esm-B3JShQKA.js";import"./axisSelectors-CLHnrIg0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DBHkuRjx.js";import"./Layer-CvvpFbTz.js";import"./types-CHsuTjVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CnqHBqft.js";import"./index-C5bCkZjo.js";import"./index-B_K7h5Kd.js";import"./RechartsWrapper-Dm2VbmvO.js";import"./index-C_JL4zJl.js";import"./fillDefinitions-BxT4sisq.js";import"./CartesianChart-DiZB4bf9.js";import"./chartDataContext-BmiG-PGw.js";import"./CategoricalChart-ksm0bf4F.js";import"./Symbols-d4YsiNiM.js";import"./symbol-BxX0emZa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-DdYHwsXU.js";import"./Rectangle-Br_LKn-m.js";import"./useAnimationId-De3l1H8l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ZUFfzXWw.js";import"./tooltipContext-BZeHx-ro.js";import"./ErrorBarContext-CJvT4p0C.js";import"./activeStyles-BaZfMbLL.js";import"./SetGraphicalItem-CC1HnwJq.js";import"./getZIndexFromUnknown-no7Oc-Fn.js";import"./useEffectiveDataKey-L4bOWji7.js";import"./useZoomAwareAnimation-QrclTCEk.js";import"./omit-NveHu9oo.js";import"./isArguments-DQZNnUO9.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
