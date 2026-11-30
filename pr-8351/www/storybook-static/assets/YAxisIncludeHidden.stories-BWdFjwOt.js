import{r as f,R as e}from"./iframe-DGpydBRS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CxhcPaD8.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CSfHXNZL.js";import{C as k}from"./ComposedChart-DcNWPqxJ.js";import{X as K}from"./XAxis-DSquEEJY.js";import{L as v}from"./Legend-Chqux4IG.js";import{B as a}from"./Bar-BWw_QMRT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiMyXUkr.js";import"./get-CjriyByo.js";import"./Label-Cny6kGcP.js";import"./Text-CKNS-CXa.js";import"./ZIndexLayer-B9wln-bc.js";import"./index-CWRM2hM6.js";import"./index-CsLNsi4p.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B8sjy7Dp.js";import"./redux-toolkit.esm-fCOynwQ0.js";import"./axisSelectors-CMM1iHSI.js";import"./diverging-Bpjc8bNk.js";import"./CartesianAxis-wIJTfZXc.js";import"./Layer-Caipigic.js";import"./types-YXtUh4DU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-QrlVBCZA.js";import"./index-C6jv6x9o.js";import"./index-Bt8X7UMl.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CzvwkwrF.js";import"./index-RmSVpRLj.js";import"./fillDefinitions-DMvLYfWA.js";import"./CartesianChart-CHsSdF_z.js";import"./chartDataContext-BRFzdDXM.js";import"./CategoricalChart-CStB4SO8.js";import"./Symbols-D6tgrxJM.js";import"./symbol-BkLbKY6F.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bpapr4NH.js";import"./uniqBy-D207ZKg5.js";import"./iteratee-qq-um3YR.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-DwQoIkvM.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cp8htT9g.js";import"./useAnimationId-CfwzM10p.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYH3ugyg.js";import"./tooltipContext-Brrd3lfI.js";import"./ErrorBarContext-BhhQD29j.js";import"./activeStyles-CLv-QTNf.js";import"./SetGraphicalItem-DX1y49cD.js";import"./getZIndexFromUnknown-D0W0BRVl.js";import"./useEffectiveDataKey-xJjHDo4_.js";import"./omit-CorbIFns.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
