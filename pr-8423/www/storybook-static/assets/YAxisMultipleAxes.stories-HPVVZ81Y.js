import{R as t}from"./iframe-DhqV9gzv.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D5_Akf7W.js";import{R as l}from"./zIndexSlice-BhSFPFDD.js";import{C as x}from"./ComposedChart-Cwm7O7pi.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C9mIWf6P.js";import{L as a}from"./Line-B6Fp_pIm.js";import{X as c}from"./XAxis-BpQGxk52.js";import{T as g}from"./Tooltip-B6GC4HJ6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-SRSzQmrH.js";import"./get-cmkoey9f.js";import"./Label-vvPW8dR-.js";import"./Text-o_a5Yh88.js";import"./ZIndexLayer-Dsj6a1zr.js";import"./index-BzivVu23.js";import"./index-DMeoVQ7A.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CVXMRb-7.js";import"./redux-toolkit.esm-BMPwvYrK.js";import"./axisSelectors-DzjEyhHy.js";import"./diverging-CeY19Axu.js";import"./CartesianAxis-ZNR-DmOJ.js";import"./Layer-DKYE9eq6.js";import"./types-BI-73Iye.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C0npLeuS.js";import"./index-KO7RjVC1.js";import"./index-BJWo88xO.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Cjz9HYn3.js";import"./index-4RSRugqe.js";import"./fillDefinitions-tGmg8hiY.js";import"./CartesianChart-0xIjC6fF.js";import"./chartDataContext-i2oHg9bg.js";import"./CategoricalChart--RpEgqDL.js";import"./dataEntryStyles-QfBl_nmf.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bb-W63Uu.js";import"./useAnimationId-Lvr85IUX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D_peyJwU.js";import"./tooltipContext-BPRJzu3-.js";import"./ErrorBarContext-BkfS7f99.js";import"./activeStyles-IP6YB37F.js";import"./SetGraphicalItem-B7S5-U1k.js";import"./getZIndexFromUnknown-C2Bp9njR.js";import"./useEffectiveDataKey-SNy5LTjQ.js";import"./useZoomAwareAnimation-CAKZnMwt.js";import"./omit-DLt2yq6K.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-MMeKeUbl.js";import"./Curve-B71uvI4m.js";import"./step-Xm2MI_oB.js";import"./path-BBMZd4YL.js";import"./ActivePoints-aep698xt.js";import"./Dot-C8uq3bIO.js";import"./Symbols-DrJqL7xv.js";import"./symbol-DnsBdN2V.js";import"./getUniqPayload-hRTII99Q.js";import"./uniqBy-1y9XYxtC.js";import"./iteratee-Cb4RQX5e.js";import"./Cross-ZL3iYZae.js";import"./Sector-DkZG8DIV.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
