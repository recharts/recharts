import{R as t}from"./iframe-DGpydBRS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CxhcPaD8.js";import{R as l}from"./zIndexSlice-CSfHXNZL.js";import{C as x}from"./ComposedChart-DcNWPqxJ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BWw_QMRT.js";import{L as a}from"./Line-CPwqJdhK.js";import{X as c}from"./XAxis-DSquEEJY.js";import{T as g}from"./Tooltip-0rpHVpYh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiMyXUkr.js";import"./get-CjriyByo.js";import"./Label-Cny6kGcP.js";import"./Text-CKNS-CXa.js";import"./ZIndexLayer-B9wln-bc.js";import"./index-CWRM2hM6.js";import"./index-CsLNsi4p.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B8sjy7Dp.js";import"./redux-toolkit.esm-fCOynwQ0.js";import"./axisSelectors-CMM1iHSI.js";import"./diverging-Bpjc8bNk.js";import"./CartesianAxis-wIJTfZXc.js";import"./Layer-Caipigic.js";import"./types-YXtUh4DU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-QrlVBCZA.js";import"./index-C6jv6x9o.js";import"./index-Bt8X7UMl.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CzvwkwrF.js";import"./index-RmSVpRLj.js";import"./fillDefinitions-DMvLYfWA.js";import"./CartesianChart-CHsSdF_z.js";import"./chartDataContext-BRFzdDXM.js";import"./CategoricalChart-CStB4SO8.js";import"./dataEntryStyles-DwQoIkvM.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cp8htT9g.js";import"./useAnimationId-CfwzM10p.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYH3ugyg.js";import"./tooltipContext-Brrd3lfI.js";import"./ErrorBarContext-BhhQD29j.js";import"./activeStyles-CLv-QTNf.js";import"./SetGraphicalItem-DX1y49cD.js";import"./getZIndexFromUnknown-D0W0BRVl.js";import"./useEffectiveDataKey-xJjHDo4_.js";import"./omit-CorbIFns.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BaEXwx1c.js";import"./Curve-9BUG1fYM.js";import"./step-C4r9joge.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Di6izkpy.js";import"./Dot-DH8PnNOR.js";import"./Symbols-D6tgrxJM.js";import"./symbol-BkLbKY6F.js";import"./getUniqPayload-Bpapr4NH.js";import"./uniqBy-D207ZKg5.js";import"./iteratee-qq-um3YR.js";import"./Cross-Bzj1AeCL.js";import"./Sector-BXjIfFRi.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
