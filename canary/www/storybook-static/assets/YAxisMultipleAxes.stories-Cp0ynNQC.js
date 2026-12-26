import{R as t}from"./iframe-CtKDf9gk.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-w4bVpzG-.js";import{R as l}from"./zIndexSlice-Dc910ahe.js";import{C as x}from"./ComposedChart-C2FPNekg.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar--wSBwiPr.js";import{L as a}from"./Line-CRCIOZ9c.js";import{X as c}from"./XAxis-DGBgS73Z.js";import{T as g}from"./Tooltip-BTehqFpL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bxi_Erl9.js";import"./get-DkFe6FfX.js";import"./Label-DNlEYC3d.js";import"./Text-CmZn3p4y.js";import"./ZIndexLayer-DeL8uJDd.js";import"./index-C1QX9NCG.js";import"./index-Cw_nk4pS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DtdUqSXJ.js";import"./redux-toolkit.esm-BwCOsLkU.js";import"./axisSelectors-r6whePwW.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Csgn11wr.js";import"./tags-1ets24TJ.js";import"./Layer-CC40YXS2.js";import"./types-BOFysFyM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-AUUKkw4k.js";import"./index-Dg-WEc2u.js";import"./index-DvAZ-0xk.js";import"./RechartsWrapper-DHFI_VpD.js";import"./index-CPlbUzZW.js";import"./fillDefinitions-XtS08d0f.js";import"./CartesianChart-B-rI_RQh.js";import"./chartDataContext-BlWMGBQe.js";import"./CategoricalChart-Br1XjfS4.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-COd-jwJM.js";import"./Rectangle-B7rRdfup.js";import"./useAnimationId-aUZ3vA87.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsLqfc8w.js";import"./tooltipContext-uKma-WyM.js";import"./ErrorBarContext-533rci1Z.js";import"./activeStyles-p66YbNbd.js";import"./SetGraphicalItem-fwPUAd15.js";import"./getZIndexFromUnknown-oYR62DrP.js";import"./useEffectiveDataKey-Crdl2isZ.js";import"./zoomAnimationRegistry-B2Zc8Co8.js";import"./Curve-_h9D1-JW.js";import"./step-BVOZg_97.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BBbgFMMY.js";import"./Dot-DUvk4AsF.js";import"./Symbols-CydEQ2wF.js";import"./symbol-exh0EjHV.js";import"./useIsDotOffScreen-V6mJKqRq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-ue1Gxnag.js";import"./Sector-BYdMuUH1.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
