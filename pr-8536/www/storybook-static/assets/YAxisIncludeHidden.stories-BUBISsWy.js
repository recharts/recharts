import{r as f,R as e}from"./iframe-Cb7Mkq8W.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DHDfeuvu.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CSdoaVBT.js";import{C as k}from"./ComposedChart-DYXUiVRz.js";import{X as K}from"./XAxis-CV7Ry7OF.js";import{L as v}from"./Legend-BH1TJKP0.js";import{B as a}from"./Bar-CMXSI4KB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./Label-CfSAUQrN.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./axisSelectors-Ca3xpnbC.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BXae1ZIK.js";import"./tags-1ets24TJ.js";import"./Layer-DYmH3SPx.js";import"./types-BI3mHa-Q.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-Dl2r2U76.js";import"./index-CzXc9h0Q.js";import"./RechartsWrapper-BNJd9SbC.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-2SxaZEI8.js";import"./Rectangle-BwNxBQVP.js";import"./useAnimationId-BYlZf0Xd.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./tooltipContext-DsoFzgB2.js";import"./ErrorBarContext-BgRI_nYC.js";import"./activeStyles-m3BkcTfe.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./getZIndexFromUnknown-BFkjSUJg.js";import"./useEffectiveDataKey-BeRiDmfQ.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
