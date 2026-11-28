import{R as e}from"./iframe-DH3RJcHd.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BVRlEKwL.js";import{R as h}from"./zIndexSlice-CG27LI3b.js";import{C as g}from"./ComposedChart-41yysdlf.js";import{L as x}from"./Line-BR4FgNxP.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Ddbi3Gz0.js";import{T as V}from"./Tooltip-Bg1jPAep.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./CartesianAxis-VD4BSmY1.js";import"./Layer-DDIEv7eb.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./Label-BvpaV5nM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./types-DLLJ5ijs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-C7ljRB99.js";import"./RechartsWrapper-BjTM2veI.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./getRadiusAndStrokeWidthFromDot-CxsPvYKK.js";import"./Curve-BgOIMJsV.js";import"./step-DliQfGlM.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BWzcbeSc.js";import"./ActivePoints-6h0r56k-.js";import"./Dot-D7Lu_nKv.js";import"./activeStyles-kMZiZ_xM.js";import"./useAnimationId-lRIGQtsk.js";import"./Symbols-DO0LYaQz.js";import"./symbol-CvNwPhzJ.js";import"./ErrorBarContext-C5VgpRDI.js";import"./SetGraphicalItem-tNoBMldf.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./useEffectiveDataKey-BCL5SklG.js";import"./getUniqPayload-Bza8zHMg.js";import"./uniqBy-pvvvuTyS.js";import"./iteratee-B7xClAMS.js";import"./isArguments-yB-y1yaH.js";import"./Cross-B4l8d91P.js";import"./Rectangle-BMhSd423.js";import"./util-Dxo8gN5i.js";import"./Sector-B9-AAYEq.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
