import{R as t}from"./iframe-ANRnBaYR.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DR0J9MPu.js";import{R as l}from"./zIndexSlice-ChdA3aSo.js";import{C as x}from"./ComposedChart-BhDjmFYx.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-PdSq3THn.js";import{L as a}from"./Line-CiEqzuAn.js";import{X as c}from"./XAxis-CeD-tB99.js";import{T as g}from"./Tooltip-BAxgZW65.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BA9EaGCA.js";import"./get-DkFe6FfX.js";import"./Label-CtkxQCuc.js";import"./Text-DokwjaV-.js";import"./ZIndexLayer-BuFVHUgU.js";import"./index-BEGqseJB.js";import"./index-dxytBu9A.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CdfCJQGz.js";import"./redux-toolkit.esm-DXAOHN4q.js";import"./axisSelectors-Dg0s-4bx.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-5At60L9g.js";import"./tags-1ets24TJ.js";import"./Layer-G4ZqHH_B.js";import"./types-BfKFHdU-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DwghwoUa.js";import"./index-C9c-wZ-h.js";import"./index-BXhBpTWg.js";import"./RechartsWrapper-Bc_dFFQY.js";import"./index-8wH0eHaf.js";import"./fillDefinitions-RlEYvLAc.js";import"./CartesianChart-BO8PDuvi.js";import"./chartDataContext-B_lwsAvo.js";import"./CategoricalChart-NoOmZ4ec.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bn9Vh9TW.js";import"./Rectangle-DFFBfHtG.js";import"./useAnimationId-VTG1T1Wg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CCy27k09.js";import"./tooltipContext-BfWDF-K2.js";import"./ErrorBarContext-ECi1ZQ5H.js";import"./activeStyles-DmA3TvNk.js";import"./SetGraphicalItem-hLnk-UkY.js";import"./getZIndexFromUnknown-B1xinVTq.js";import"./useEffectiveDataKey-DaZDRnKh.js";import"./getRadiusAndStrokeWidthFromDot-YhLdjZTb.js";import"./Curve-Bbrqb1Gf.js";import"./step-9VfKXfnn.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DMEgcQmI.js";import"./Dot-3ufUc1co.js";import"./Symbols-C0_AD36Q.js";import"./symbol-DcHmrwTI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BIQH5jlA.js";import"./Sector-C3_o7Mrc.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
