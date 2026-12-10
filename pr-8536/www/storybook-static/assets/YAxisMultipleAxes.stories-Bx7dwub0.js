import{R as t}from"./iframe-SI6OK17z.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B7AoDd9I.js";import{R as l}from"./zIndexSlice-C5vO6j7h.js";import{C as x}from"./ComposedChart-Dh4URUYs.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dy7mhU_T.js";import{L as a}from"./Line-BvFQIKYs.js";import{X as c}from"./XAxis-CdUkcYh_.js";import{T as g}from"./Tooltip-jmEmL37L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8EImc53.js";import"./get-DkFe6FfX.js";import"./Label-BSn6NbXE.js";import"./Text-DUndA7Po.js";import"./ZIndexLayer-Mu3s3HEA.js";import"./index-CiIRfRMm.js";import"./index-BPcUfEAH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-H3IMkFGw.js";import"./redux-toolkit.esm-bLurMUnR.js";import"./axisSelectors-CIVBtSZt.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DGXUXju5.js";import"./tags-1ets24TJ.js";import"./Layer-Gn-BqzN7.js";import"./types-Dyn2Ojds.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBuKAXq9.js";import"./index-BQh87tu9.js";import"./index-B-4tcktX.js";import"./RechartsWrapper-DyLoLkfd.js";import"./index-BeOmOFAh.js";import"./fillDefinitions-xqiiluf-.js";import"./CartesianChart-BWzL4vE_.js";import"./chartDataContext-D6zySURf.js";import"./CategoricalChart-BXfDzHRb.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BDr1e9Zn.js";import"./Rectangle-DOMOCFte.js";import"./useAnimationId-D_Ffhzqi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BOGsmKiY.js";import"./tooltipContext-C7wv9pWP.js";import"./ErrorBarContext-C6YvrWrX.js";import"./activeStyles-Dyt8fYor.js";import"./SetGraphicalItem-Bba5jOSH.js";import"./getZIndexFromUnknown--zabZS3G.js";import"./useEffectiveDataKey-BgpsuqhJ.js";import"./getRadiusAndStrokeWidthFromDot-BaSHQYX3.js";import"./Curve-BUSq0uu9.js";import"./step-fBauRzRr.js";import"./path-BBMZd4YL.js";import"./ActivePoints-PXyogok9.js";import"./Dot-DNEbivSp.js";import"./Symbols-BUmrLwIz.js";import"./symbol-BKoYMP0P.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-GqUnv68a.js";import"./Sector-BvsxA3Tl.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
