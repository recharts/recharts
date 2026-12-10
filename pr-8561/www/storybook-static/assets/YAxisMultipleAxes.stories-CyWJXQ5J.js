import{R as t}from"./iframe-CPhXR0mw.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BeN_sqzA.js";import{R as l}from"./zIndexSlice-rrmPFue3.js";import{C as x}from"./ComposedChart-DN4blQWO.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bfpbrfx4.js";import{L as a}from"./Line-TpNhhgSR.js";import{X as c}from"./XAxis-Cn8-lIES.js";import{T as g}from"./Tooltip-B4orWbWu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PtR2TwBj.js";import"./get-DkFe6FfX.js";import"./Label-4sZexEiB.js";import"./Text-CQw9mgoQ.js";import"./ZIndexLayer-D12AcUij.js";import"./index-Bfd3CYZq.js";import"./index-C_K0GKZD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CavfQdJa.js";import"./redux-toolkit.esm-Ds-cwI2_.js";import"./axisSelectors-Cvxg0ey0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-ool21JhF.js";import"./tags-1ets24TJ.js";import"./Layer-DSLJUWEE.js";import"./types-XeRmsAYa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BM9HVwKV.js";import"./index-w2yrw1Ni.js";import"./index-DcJjDuiQ.js";import"./RechartsWrapper-3IxUmF7R.js";import"./index-BgS-8WLm.js";import"./fillDefinitions-BhEi-l0F.js";import"./CartesianChart-fpdFf-E-.js";import"./chartDataContext-DYZpCZlP.js";import"./CategoricalChart-BeNh1c6R.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cb6H9GxL.js";import"./Rectangle-CSdO3aBx.js";import"./useAnimationId-DyCjx2O9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-wRoVsyBH.js";import"./tooltipContext-4s5BSHpj.js";import"./ErrorBarContext-hB8hoZ_h.js";import"./activeStyles-Beq8xxyD.js";import"./SetGraphicalItem-BHdQiHmu.js";import"./getZIndexFromUnknown-Cgc9UmQX.js";import"./useEffectiveDataKey-Dghn6CIU.js";import"./getRadiusAndStrokeWidthFromDot-DXOefdXB.js";import"./Curve-JsbWhbkE.js";import"./step-CfscYZ0K.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C0OQCkuE.js";import"./Dot-m_uTbIti.js";import"./Symbols-BUvSzFEp.js";import"./symbol-IJEQXDdy.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Do5a-5be.js";import"./Sector-DjU0GWRa.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
